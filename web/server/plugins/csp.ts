import { randomBytes } from "node:crypto"
import { useServerHooks } from "nuxt/server"

function stamp(html: string, nonce: string) {
  let result = ""
  let last = 0
  let open = false

  for (const match of html.matchAll(/<script\b([^>]*)>|<\/script>/gi)) {
    const index = match.index ?? 0

    if (match[0][1] === "/") {
      open = false
      continue
    }

    if (open) {
      continue
    }

    open = true
    const attrs = match[1] ?? ""

    if (/\snonce\s*=/i.test(attrs)) {
      continue
    }

    const type = /\stype\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1]?.toLowerCase()

    if (type === "application/ld+json" || type === "application/json") {
      continue
    }

    result += html.slice(last, index) + `<script nonce="${nonce}"${attrs}>`
    last = index + match[0].length
  }

  return result + html.slice(last)
}

export default defineNitroPlugin(() => {
  useServerHooks().hook("render:html", (html, { event }) => {
    const nonce = randomBytes(16).toString("base64")

    for (const key of ["head", "bodyPrepend", "bodyAppend"] as const) {
      html[key] = html[key].map(chunk => stamp(chunk, nonce))
    }

    setHeader(event, "content-security-policy", [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      `script-src 'self' 'nonce-${nonce}' 'wasm-unsafe-eval'`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' https://s3.zyner.org data:",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-src 'none'",
      "child-src 'none'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "manifest-src 'self'",
      "worker-src 'self' blob:",
      "upgrade-insecure-requests",
    ].join("; "))
  })
})
