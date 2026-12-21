// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/ui", "@nuxtjs/sitemap"],
  site: {
    url: "https://zyner.org",
    name: "Zyner",
  },
  sitemap: {
    zeroRuntime: true,
  },
  css: ["~/assets/css/main.css"],
  compatibilityDate: "2026-12-21",
  devtools: { enabled: false },
  devServer: {
    host: "0.0.0.0",
    port: 3000,
  },
  vite: {
    server: {
      allowedHosts: ["proxy.revilo0509.net"],
    },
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
  },
  vue: {
    compilerOptions: {
      isCustomElement: tag => tag === "altcha-widget",
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: "sv" },
      title: "Zyner - Ideell förening för IT-entusiaster",
      link: [{ rel: "icon", href: "https://s3.zyner.org/brand/logo.svg" }],
    },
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
  },
  mdc: {
    headings: {
      anchorLinks: false,
    },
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
        "mdi:broadcast",
        "mdi:check",
        "mdi:check-decagram",
        "mdi:chevron-down",
        "mdi:clipboard-check-outline",
        "mdi:docker",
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
        "mdi:school",
        "mdi:server",
        "mdi:web",
        "simple-icons:fluxer",
      ],
      scan: true,
    },
  },
})
