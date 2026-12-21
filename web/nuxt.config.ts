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
        "mdi:account-group",
        "mdi:account-key",
        "mdi:account-multiple",
        "mdi:account-plus",
        "mdi:chevron-down",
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
