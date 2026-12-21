export default defineNuxtPlugin((nuxtApp) => {
  const storageKey = "zyner.org.language"
  const { locale } = useSiteI18n()

  nuxtApp.hook("app:mounted", () => {
    const saved = localStorage.getItem(storageKey)

    if (saved === "sv" || saved === "en") {
      locale.value = saved
    }
    else {
      const browserLang = navigator.language.split("-")[0]

      if (browserLang === "sv" || browserLang === "en") {
        locale.value = browserLang
      }
    }

    watch(locale, (value) => {
      localStorage.setItem(storageKey, value)
    })
  })
})
