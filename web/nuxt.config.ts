// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/ui"],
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
        "mdi:check",
        "mdi:chevron-down",
        "mdi:clipboard-check-outline",
        "mdi:docker",
        "mdi:email",
        "mdi:file-code",
        "mdi:file-document",
        "mdi:format-list-text",
        "mdi:github",
        "mdi:home",
        "mdi:instagram",
        "mdi:key",
        "mdi:link",
        "mdi:menu-down",
        "mdi:linkedin",
        "mdi:open-source-initiative",
        "mdi:phone",
        "mdi:school",
        "mdi:server",
        "simple-icons:fluxer",
      ],
      scan: true,
    },
  },
})
