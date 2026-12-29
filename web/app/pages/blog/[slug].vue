<template>
  <div v-if="post">
    <UContainer>
      <article class="mx-auto max-w-[42rem] pt-10 pb-12 lg:pt-16 lg:pb-16">
        <header class="flex flex-col items-center text-center">
          <div :lang="foreignLanguage(post.locale)">
            <h1 class="type-page text-balance text-highlighted">
              {{ keepHyphens(post.title) }}
            </h1>
            <p class="type-lead mt-4 text-balance text-toned">
              {{ keepHyphens(post.description) }}
            </p>
          </div>
          <BlogByline class="mt-6 text-start" :author="post.author" :date="post.date" :minutes="minutes" />
        </header>

        <AppLanguageNotice class="mt-8" :language="post.locale" />

        <BlogCover class="mt-8 lg:mt-10" :subject="post.cover" />

        <nav v-if="toc.length > 2" aria-labelledby="post-contents" class="mt-8 border-b border-default pb-6 lg:mt-10">
          <h2 id="post-contents" class="type-item text-highlighted">
            {{ $t("statutes.contents") }}
          </h2>
          <ol class="mt-2">
            <li v-for="link in toc" :key="link.id">
              <a class="flex min-h-10 items-center text-toned transition-colors hover:text-primary" :href="`#${link.id}`">{{ link.text }}</a>
            </li>
          </ol>
        </nav>

        <div class="article-text mt-8 lg:mt-10" :lang="foreignLanguage(post.locale)">
          <ContentRenderer :value="post" />
        </div>

        <footer class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-default pt-6 lg:mt-12">
          <BlogTopics :topics="post.tags" />
          <BlogShare :title="post.title" />
        </footer>
      </article>
    </UContainer>

    <HomeSection v-if="related.length" id="more-posts" :title="$t('blog.more')">
      <ol class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="item in related" :key="item.slug" class="md:max-lg:last:hidden">
          <BlogCard heading="h3" :post="item" />
        </li>
      </ol>

      <template #actions>
        <ULink class="type-body inline-flex min-h-11 items-center font-medium text-link" raw :to="localePath('/blog')">
          {{ $t("blog.read_more") }}
        </ULink>
      </template>
    </HomeSection>
  </div>
</template>

<script setup lang="ts">
const { locale, defaultLocale } = useI18n()
const localePath = useLocalePath()
const { languageTag, foreignLanguage } = useLanguages()
const setAvailableLanguages = useAvailableLanguages()
const route = useRoute()
const { config } = await useWebConfig()

const slug = computed(() => {
  const value = route.params.slug
  return typeof value === "string" ? value : ""
})

const { data } = await useAsyncData(
  () => `blog-post-${locale.value}-${slug.value}`,
  async () => {
    const found = pickTranslation(
      await queryCollection("blog").where("slug", "=", slug.value).all(),
      [locale.value, defaultLocale],
    )
    const body = found?.item.body as { value?: unknown[] } | undefined
    if (body?.value) {
      body.value = body.value.map(joinHyphens)
    }

    return found
  },
)
const post = computed(() => data.value?.item)

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: $t("blog.missing"),
    fatal: true,
  })
}

setAvailableLanguages(post.value.locale, data.value?.languages ?? [])

const { data: latest } = await useBlogPosts()

const related = computed(() => (latest.value ?? []).filter(item => item.slug !== slug.value).slice(0, 3))

function textOf(node: unknown): string {
  if (typeof node === "string") {
    return node
  }

  return Array.isArray(node) ? node.slice(2).map(textOf).join(" ") : ""
}

const minutes = computed(() => {
  const nodes: unknown[] = (post.value?.body as { value?: unknown[] } | undefined)?.value ?? []
  const words = nodes.map(textOf).join(" ").split(/\s+/).filter(Boolean).length

  return Math.max(1, Math.round(words / 200))
})

const toc = computed(() => post.value?.body?.toc?.links ?? [])

const title = computed(() => post.value?.title ?? "")
const description = computed(() => post.value?.description ?? "")
const language = computed(() => languageTag(post.value?.locale ?? locale.value))

const cover = usePageSeo({ title, description, cover: () => post.value?.cover })

const authorAvatar = computed(() => avatarFor(config.value.users, post.value?.author))

useSeoMeta({
  ogType: "article",
  articleAuthor: () => post.value?.author ? [post.value.author] : undefined,
  articlePublishedTime: () => post.value?.date,
})

useSchemaOrg([
  defineArticle({
    "@type": "BlogPosting",
    headline: title.value,
    description: description.value,
    image: cover,
    author: {
      image: authorAvatar.value?.original,
      name: post.value?.author,
    },
    datePublished: post.value?.date,
    inLanguage: language.value,
  }),
])
</script>
