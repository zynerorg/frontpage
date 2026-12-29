import { createServer } from "node:http";
import { createChallenge, randomInt, verifySolution } from "altcha-lib";
import type { Challenge, Solution } from "altcha-lib";
import { deriveKey } from "altcha-lib/algorithms/pbkdf2";
import { createTransport } from "nodemailer";
import { z } from "zod";

const portRaw = process.env.PORT?.trim();
const smtpPortRaw = process.env.SMTP_PORT?.trim();
const port = portRaw ? Number(portRaw) : 3000;
const smtpPort = smtpPortRaw ? Number(smtpPortRaw) : 587;
const smtpHost = process.env.SMTP_HOST?.trim() ?? "";
const smtpUser = process.env.SMTP_USER?.trim() ?? "";
const smtpPassword = process.env.SMTP_PASSWORD?.trim() ?? "";
const smtpFrom = process.env.SMTP_FROM?.trim() ?? "";
const captchaSecret = process.env.CAPTCHA_SECRET?.trim() ?? "";

if (!captchaSecret) throw new Error("Missing CAPTCHA_SECRET");
if (!smtpHost) throw new Error("Missing SMTP_HOST");
if (!smtpUser) throw new Error("Missing SMTP_USER");
if (!smtpPassword) throw new Error("Missing SMTP_PASSWORD");
if (!smtpFrom) throw new Error("Missing SMTP_FROM");
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("Invalid PORT");
}
if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
  throw new Error("Invalid SMTP_PORT");
}

const transport = createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpPort === 465,
  requireTLS: smtpPort === 587,
  auth: { user: smtpUser, pass: smtpPassword },
});

const application = z.object({
  email: z
    .string()
    .trim()
    .min(1, "email is required")
    .max(320, "email is required")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "email is invalid"),
  name: z
    .string()
    .trim()
    .min(1, "name is required")
    .max(200, "name is required"),
  phone: z
    .string()
    .trim()
    .regex(/^\+[1-9]\d{7,14}$/, "phone is invalid"),
  address: z
    .string()
    .trim()
    .min(1, "address is required")
    .max(300, "address is required"),
  postalCode: z
    .string()
    .trim()
    .min(1, "postalCode is required")
    .max(20, "postalCode is required"),
  city: z
    .string()
    .trim()
    .min(1, "city is required")
    .max(100, "city is required"),
  country: z
    .string()
    .trim()
    .min(1, "country is required")
    .max(100, "country is required"),
  vm: z
    .object({
      username: z
        .string()
        .trim()
        .min(1, "username is required")
        .regex(/^[a-z][a-z0-9-]{0,31}$/, "username is invalid"),
      login: z.enum(["ssh", "password"], "login is invalid"),
      sshKey: z
        .string()
        .trim()
        .min(1, "sshKey is required")
        .max(8192, "sshKey is required")
        .regex(/^(ssh-|ecdsa-sha2-|sk-)/, "sshKey is invalid")
        .refine((key) => !/private key/i.test(key), "sshKey is invalid")
        .optional(),
      distro: z.enum(["debian13", "custom"], "distro is invalid"),
      distroCustom: z
        .string()
        .trim()
        .max(100, "distroCustom is required")
        .optional(),
    })
    .refine(
      (vm) => vm.distro !== "custom" || !!vm.distroCustom,
      "distroCustom is required",
    )
    .refine(
      (vm) => vm.login === "password" || !!vm.sshKey,
      "sshKey is required",
    )
    .nullable(),
  mailcow: z.boolean("mailcow is required"),
  idp: z.boolean("idp is required"),
  yubikeys: z.union([z.literal(0), z.literal(1), z.literal(2)], "yubikeys is invalid"),
  statutes: z.literal(true, "statutes must be accepted"),
  captcha: z
    .string()
    .trim()
    .min(1, "captcha is required")
    .max(8192, "captcha is required"),
});

const usedCaptchas = new Set<string>();

function rememberCaptcha(id: string) {
  if (usedCaptchas.has(id)) return false;

  usedCaptchas.add(id);

  if (usedCaptchas.size > 1000) {
    const oldest = usedCaptchas.values().next().value;

    if (oldest) usedCaptchas.delete(oldest);
  }

  return true;
}

function captchaPayload(payload: string) {
  try {
    const decoded: unknown = JSON.parse(
      Buffer.from(payload, "base64").toString("utf8"),
    );

    if (!decoded || typeof decoded !== "object") return null;

    const { challenge, solution } = decoded as {
      challenge?: Challenge;
      solution?: Solution;
    };
    const nonce = challenge?.parameters?.nonce;

    if (!challenge?.parameters || !solution || typeof nonce !== "string") {
      return null;
    }

    return { challenge, solution, nonce };
  } catch {
    return null;
  }
}

async function captchaOk(payload: string) {
  const parsed = captchaPayload(payload);

  if (!parsed) return false;

  try {
    const result = await verifySolution({
      challenge: parsed.challenge,
      solution: parsed.solution,
      deriveKey,
      hmacSignatureSecret: captchaSecret,
    });

    return result.verified && rememberCaptcha(parsed.nonce);
  } catch {
    return false;
  }
}

createServer(async (request, response) => {
  const headers = { "content-type": "application/json; charset=utf-8" };
  const path = new URL(request.url ?? "/", "http://localhost").pathname;

  if (request.method === "GET" && path === "/health") {
    response.writeHead(200, headers);
    response.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (request.method === "GET" && path === "/api/v1/captcha") {
    const challenge = await createChallenge({
      algorithm: "PBKDF2/SHA-256",
      cost: 5_000,
      counter: randomInt(10_000, 5_000),
      deriveKey,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      hmacSignatureSecret: captchaSecret,
    });

    response.writeHead(200, { ...headers, "cache-control": "no-store" });
    response.end(JSON.stringify(challenge));
    return;
  }

  if (request.method !== "POST" || path !== "/api/v1/membership") {
    response.writeHead(404, headers);
    response.end(JSON.stringify({ error: "not found" }));
    return;
  }

  const type = request.headers["content-type"] ?? "";

  if (type.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    response.writeHead(415, headers);
    response.end(
      JSON.stringify({ error: "content type must be application/json" }),
    );
    return;
  }

  const chunks: Buffer[] = [];
  let size = 0;

  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;

    if (size > 48 * 1024) {
      response.writeHead(400, headers);
      response.end(JSON.stringify({ error: "body is too large" }));
      return;
    }

    chunks.push(buffer);
  }

  let input: unknown;

  try {
    input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    response.writeHead(400, headers);
    response.end(JSON.stringify({ error: "invalid json" }));
    return;
  }

  const parsed = application.safeParse(input);

  if (!parsed.success) {
    response.writeHead(400, headers);
    response.end(
      JSON.stringify({
        error: parsed.error.issues[0]?.message ?? "invalid application",
      }),
    );
    return;
  }

  const body = parsed.data;

  if (!(await captchaOk(body.captcha))) {
    response.writeHead(400, headers);
    response.end(JSON.stringify({ error: "captcha is invalid" }));
    return;
  }

  const name = body.name.replace(/[\r\n]+/g, " ");
  const lines = [
    "Ny medlemsansökan",
    "",
    `Namn: ${body.name}`,
    `E-post: ${body.email}`,
    `Telefon: ${body.phone}`,
    `Adress: ${body.address}`,
    `Postnummer: ${body.postalCode}`,
    `Ort: ${body.city}`,
    `Land: ${body.country}`,
    "",
    `VM: ${body.vm ? "ja" : "nej"}`,
  ];

  if (body.vm) {
    lines.push(
      `Användarnamn: ${body.vm.username}`,
      `Operativsystem: ${body.vm.distro === "debian13" ? "Debian 13" : body.vm.distroCustom}`,
    );

    if (body.vm.login === "password") {
      lines.push("Inloggning: lösenord");
    } else {
      lines.push("SSH-nyckel:", body.vm.sshKey ?? "");
    }
  }

  lines.push(
    "",
    `E-postkonto: ${body.mailcow ? "ja" : "nej"}`,
    `IdP-konto: ${body.idp ? "ja" : "nej"}`,
    `YubiKey 5C NFC: ${body.yubikeys === 0 ? "nej" : `${body.yubikeys} (om lager finns)`}`,
    "",
    "Stadgarna godkändes genom att ansökan skickades.",
  );

  try {
    await transport.sendMail({
      from: smtpFrom,
      to: "styrelsen@zyner.org",
      replyTo: body.email,
      subject: `Medlemsansökan från ${name}`,
      text: lines.join("\n"),
    });
  } catch {
    console.error("membership mail failed");
    response.writeHead(502, headers);
    response.end(JSON.stringify({ error: "application could not be sent" }));
    return;
  }

  try {
    await transport.sendMail({
      from: smtpFrom,
      to: body.email,
      replyTo: "styrelsen@zyner.org",
      subject: "Din medlemsansökan har tagits emot / We have received your application",
      text: [
        `Hej ${name},`,
        "",
        "Tack för din medlemsansökan till Zyner. Vi har tagit emot den.",
        "",
        "Om du har frågor är du välkommen att svara på det här meddelandet.",
        "",
        "Thank you for applying to become a member of Zyner. We have received your application.",
        "",
        "If you have any questions, you are welcome to reply to this email.",
        "",
        "Med vänliga hälsningar,",
        "Zyner",
      ].join("\n"),
    });
  } catch {
    console.error("membership confirmation mail failed");
  }

  response.writeHead(204);
  response.end();
}).listen(port, "0.0.0.0", () => {
  console.log(`listening on ${port}`);
});
