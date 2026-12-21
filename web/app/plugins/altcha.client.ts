export default defineNuxtPlugin(async () => {
  await import("altcha")
  await import("altcha/i18n/en")
  await import("altcha/i18n/sv")
})
