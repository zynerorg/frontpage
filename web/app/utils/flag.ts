export function flagIcon(code?: string) {
  const key = code?.toLowerCase()
  const country = key === "en" ? "us" : key === "sv" ? "se" : key

  return country ? `i-flag:${country}-4x3` : ""
}
