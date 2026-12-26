// https://nuxt.com/docs/api/configuration/nuxt-config
import { createHash } from "node:crypto"
import { readdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"

// script-src 'self' blocks Nuxt's inline config, color-mode, and import map.
// Those scripts change between builds, so their hashes are written into the
// nginx policy that the image copies from .output.
async function htmlFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const files: string[] = []

  for (const entry of entries) {
    const path = join(dir, entry.name)

    if (entry.isDirectory()) {
      files.push(...await htmlFiles(path))
    }
    else if (entry.name.endsWith(".html")) {
      files.push(path)
    }
  }

  return files
}

function inlineScriptHashes(html: string) {
  const hashes: string[] = []

  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = match[1] ?? ""
    const body = match[2] ?? ""

    if (/\bsrc\s*=/i.test(attrs) || body.length === 0) {
      continue
    }

    const type = /\btype\s*=\s*["']([^"']+)["']/i.exec(attrs)?.[1]

    if (type === "application/json" || type === "application/ld+json") {
      continue
    }

    if (type && type !== "importmap" && type !== "module" && type !== "text/javascript") {
      continue
    }

    const digest = createHash("sha256").update(body).digest("base64")
    hashes.push(`'sha256-${digest}'`)
  }

  return hashes
}

export default defineNuxtConfig({
  modules: ["@nuxt/ui", "@nuxt/content", "@nuxtjs/i18n", "@nuxtjs/seo"],
  site: {
    url: "https://zyner.org",
    name: "Zyner",
    defaultLocale: "sv-SE",
    separator: "-",
  },
  seo: {
    meta: {
      author: "Zyner",
      keywords: "Zyner, IT, förening, IT-intresse, kunskap, nätverk",
      ogImage: "https://s3.zyner.org/frontpage/assets/hero.png",
      ogImageSecureUrl: "https://s3.zyner.org/frontpage/assets/hero.png",
    },
  },
  sitemap: {
    zeroRuntime: true,
  },
  schemaOrg: {
    reactive: true,
    identity: {
      type: "Organization",
      name: "Zyner",
      legalName: "ZYNER",
      foundingDate: "2025-02-08",
      foundingLocation: {
        "@type": "Place",
        name: "Eslöv",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Torpstigen 2A lgh 1206",
          postalCode: "241 32",
          addressLocality: "Eslöv",
          addressRegion: "Skåne",
          addressCountry: "SE",
        },
      },
      url: "https://zyner.org",
      logo: "https://s3.zyner.org/brand/logo.svg",
      email: "support@zyner.org",
      telephone: "+46-10-808-63-53",
      address: {
        streetAddress: "Telefonistgatan 11 lgh 1408",
        postalCode: "224 81",
        addressLocality: "Lund",
        addressRegion: "Skåne",
        addressCountry: "SE",
      },
      sameAs: [
        "https://github.com/zynerorg",
        "https://hub.docker.com/u/zyner",
        "https://instagram.com/zynerofficial",
      ],
    },
  },
  content: {
    experimental: {
      sqliteConnector: "native",
    },
  },
  css: ["~/assets/css/main.css"],
  compatibilityDate: "2026-12-21",
  devtools: { enabled: false },
  devServer: {
    host: "0.0.0.0",
    port: 3000,
  },
  hooks: {
    "build:manifest": (manifest) => {
      const heavy = new Set(
        Object.keys(manifest).filter(key =>
          key.includes("pdfmake") || key.includes("html-to-pdfmake") || key.includes("shiki"),
        ),
      )

      for (const item of Object.values(manifest)) {
        if (!item.dynamicImports?.length) {
          continue
        }

        item.dynamicImports = item.dynamicImports.filter(id => !heavy.has(id))
      }
    },
    async "nitro:init"(nitro) {
      nitro.hooks.hook("prerender:done", async () => {
        const root = process.cwd()
        const outputDir = join(root, ".output")
        const hashes = new Set<string>()

        for (const file of await htmlFiles(join(outputDir, "public"))) {
          for (const hash of inlineScriptHashes(await readFile(file, "utf8"))) {
            hashes.add(hash)
          }
        }

        const sourcePath = join(root, "security-headers.conf")
        const source = await readFile(sourcePath, "utf8")
        const marker = "script-src 'self'"

        if (!source.includes(marker)) {
          throw new Error(`${sourcePath} is missing ${marker}`)
        }

        if (hashes.size === 0) {
          throw new Error("nuxt generate produced no inline script hashes for the content security policy")
        }

        const policy = source.replace(marker, `${marker} ${[...hashes].sort().join(" ")}`)
        await writeFile(join(outputDir, "security-headers.conf"), policy)
      })
    },
  },
  vue: {
    compilerOptions: {
      isCustomElement: tag => tag === "altcha-widget",
    },
  },
  vite: {
    vue: {
      features: {
        // Scope ids must ignore source. Nuxt i18n rewrites <script setup> before one production compile and not the other.
        componentIdGenerator: "filepath",
      },
    },
  },
  app: {
    head: {
      link: [{ rel: "icon", href: "https://s3.zyner.org/brand/logo.svg" }],
    },
  },
  i18n: {
    baseUrl: "https://zyner.org",
    defaultLocale: "en",
    locales: [
      { code: "en", language: "en-US", file: "en-US.json" },
      { code: "sv", language: "sv-SE", file: "sv-SE.json" },
    ],
    strategy: "prefix_and_default",
  },
  colorMode: {
    classSuffix: "",
    fallback: "light",
    preference: "system",
    storageKey: "zyner.org.theme",
  },
  ui: {
    fonts: false,
    mdc: true,
    content: true,
  },
  icon: {
    fallbackToApi: false,
    clientBundle: {
      icons: [
        "fa6-brands:discord",
        "mdi:account",
        "mdi:account-group",
        "mdi:account-key",
        "mdi:account-multiple",
        "mdi:account-plus",
        "mdi:apps",
        "mdi:arrow-left",
        "mdi:broadcast",
        "mdi:check",
        "mdi:check-decagram",
        "mdi:chevron-down",
        "mdi:chevron-right",
        "mdi:clipboard-check-outline",
        "mdi:console",
        "mdi:content-copy",
        "mdi:disc",
        "mdi:docker",
        "mdi:eject",
        "mdi:email",
        "mdi:file-code",
        "mdi:file-document",
        "mdi:file-pdf-box",
        "mdi:file-send-outline",
        "mdi:flag",
        "mdi:format-list-text",
        "mdi:github",
        "mdi:home",
        "mdi:instagram",
        "mdi:ip-network",
        "mdi:key",
        "mdi:lan",
        "mdi:link",
        "mdi:menu-down",
        "mdi:linkedin",
        "mdi:minecraft",
        "mdi:open-source-initiative",
        "mdi:phone",
        "mdi:play",
        "mdi:restart",
        "mdi:school",
        "mdi:server",
        "mdi:stop",
        "mdi:web",
        "flag:dk-4x3",
        "flag:fi-4x3",
        "flag:no-4x3",
        "flag:se-4x3",
        "flag:us-4x3",
        "lucide:arrow-up-right",
        "lucide:file",
        "lucide:hash",
        "lucide:search",
        "lucide:x",
        "selfhst:bookstack",
        "selfhst:forgejo",
        "selfhst:immich",
        "selfhst:mailcow",
        "selfhst:mealie",
        "selfhst:miniflux",
        "selfhst:nextcloud",
        "selfhst:ntfy",
        "selfhst:paperless-ngx",
        "selfhst:uptime-kuma",
        "selfhst:vaultwarden",
        "selfhst:vikunja",
        "simple-icons:fluxer",
        "simple-icons:ghost",
        "thesvg-color:zipline",
      ],
      scan: true,
    },
  },
})
