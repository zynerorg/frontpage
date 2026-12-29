<template>
  <div>
    <AppPageHeader :description="$t('pages.blog.description')" :title="$t('pages.blog.title')" />

    <AppPageBody>
      <div id="posts" ref="list" class="scroll-mt-[calc(var(--ui-header-height)+1.5rem)]" tabindex="-1">
        <BlogFilter class="mb-8 lg:mb-10" :tag="tag" :topics="topics" :total="posts?.length ?? 0" />

        <ol v-if="visible.length" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="(post, index) in visible" :key="post.slug">
            <BlogCard :post="post" />
          </li>
        </ol>
        <p v-else class="type-body text-toned">
          {{ $t("blog.empty") }}
        </p>

        <BlogPager v-if="pages > 1" class="mt-10 lg:mt-12" :page="page" :pages="pages" :tag="tag" @change="list?.focus({ preventScroll: true })" />
      </div>
    </AppPageBody>
  </div>
</template>

<script setup lang="ts">
const perPage = 12

const route = useRoute()
const list = useTemplateRef("list")

const tag = computed(() => String(route.query.tag ?? ""))
const page = computed(() => Number(route.query.page ?? 1))

const { data: posts } = await useBlogPosts()

const matches = computed(() => {
  const all = posts.value ?? []
  return tag.value ? all.filter(post => post.tags?.some(name => name === tag.value)) : all
})
const pages = computed(() => Math.max(1, Math.ceil(matches.value.length / perPage)))
const visible = computed(() => matches.value.slice((page.value - 1) * perPage, page.value * perPage))
const topics = computed(() => {
  const counts = new Map<string, number>()
  for (const name of (posts.value ?? []).flatMap(post => post.tags ?? [])) {
    counts.set(name, (counts.get(name) ?? 0) + 1)
  }

  return [...counts].map(([name, count]) => ({ name, count }))
})

if ((tag.value && !matches.value.length) || !Number.isInteger(page.value) || page.value < 1 || page.value > pages.value) {
  throw createError({ statusCode: 404, fatal: true })
}

const title = computed(() => {
  const name = tag.value ? $t(`blog.tags.${tag.value}`) : $t("pages.blog.title")
  return page.value > 1 ? $t("blog.page_title", { title: name, page: page.value }) : name
})
const description = computed(() => $t("pages.blog.description"))

usePageSeo({ title, description, cover: "i-ph-article-fill" })
</script>
