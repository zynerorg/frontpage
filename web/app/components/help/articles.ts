export const helpTopics = ["membership", "payment", "resources", "mirror", "association"] as const

export async function useHelpArticles() {
  const { locale, t, defaultLocale } = useI18n()
  const localePath = useLocalePath()

  const { data } = await useAsyncData(
    () => `help-articles-${locale.value}`,
    async () => pickTranslations(
      await queryCollection("help")
        .order("order", "ASC")
        .select("title", "description", "slug", "locale", "category", "path")
        .all(),
      [locale.value, defaultLocale],
    ),
  )

  return computed(() => helpTopics.map(topic => ({
    id: topic,
    title: t(`help.topics.${topic}`),
    articles: (data.value ?? [])
      .filter(article => article.category === topic)
      .map(article => ({ ...article, to: localePath(`/help/${article.slug}`) })),
  })))
}
