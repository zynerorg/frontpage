import en from "~/locales/en.json"
import sv from "~/locales/sv.json"

export const locales = ["en", "sv"] as const

export type Locale = (typeof locales)[number]

const messages: Record<Locale, typeof en> = { en, sv }

export function useSiteI18n() {
  const locale = useState<Locale>("locale", () => "sv")

  function translate(catalog: typeof en, key: string) {
    const value = key.split(".").reduce<unknown>((node, part) => {
      if (node && typeof node === "object" && part in node) {
        return (node as Record<string, unknown>)[part]
      }

      return undefined
    }, catalog)

    return typeof value === "string" ? value : undefined
  }

  function t(key: string, params?: Record<string, string | number>) {
    let text = translate(messages[locale.value], key)
      ?? translate(messages.en, key)
      ?? key

    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.replaceAll(`{${name}}`, String(value))
      }
    }

    return text
  }

  return { locale, t }
}
