<template>
  <section>
    <div class="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_18rem]">
      <UPageHeader
        :description="adoption"
        :title="t('statutes.title')"
        :ui="{
          container: 'grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center',
          wrapper: 'contents!',
          title: 'col-start-1 row-start-1',
          description: 'col-start-1 row-start-2 mt-0!',
          links: 'col-start-1 row-start-3 justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center',
        }"
      >
        <template #links>
          <UButton
            icon="i-mdi-file-pdf-box"
            :label="t('statutes.download')"
            :loading="downloading"
            @click="downloadPdf"
          />
          <UButton
            :label="t('statutes.propose')"
            to="/statutes/edit"
            variant="outline"
          />
        </template>
      </UPageHeader>

      <UContentToc
        class="max-md:-mt-10 md:col-start-2 md:row-span-2 md:row-start-1"
        highlight
        highlight-variant="circuit"
        :links="links"
        :ui="{ root: 'md:m-0! md:p-0!', container: 'md:border-0!' }"
      >
        <template #top>
          <UContentSearchButton
            :class="['mb-4 w-full', { 'max-md:hidden': scrolled }]"
            :collapsed="false"
            size="sm"
          />
        </template>
      </UContentToc>

      <article class="min-w-0 -mt-[4.5rem]" lang="sv" ref="article">
        <MDCRenderer v-if="document?.body" :body="document.body" />
      </article>
    </div>

    <ClientOnly>
      <UContentSearch
        :color-mode="false"
        :fuse="{ resultLimit: 40 }"
        :links="searchLinks"
      />
    </ClientOnly>
  </section>
</template>

<script setup lang="ts">
import source from "~/content/stadgar.md?raw"
import { splitFrontmatter, statutesAdoption, statutesBody } from "~/stadgar/frontmatter"
import { downloadStatutesPdf } from "~/stadgar/pdf"

const { t } = useSiteI18n()
const article = useTemplateRef("article")
const downloading = ref(false)
const nuxtApp = useNuxtApp()
const { frontmatter, body: markdown } = splitFrontmatter(source)
const statutesMarkdown = statutesBody(markdown)

const { data: document } = await useAsyncData("statutes-document", async () => {
  if (import.meta.client) {
    return null
  }

  const { parseMarkdown } = await import("@nuxtjs/mdc/runtime")
  return parseMarkdown(statutesMarkdown, {
    highlight: false,
    toc: { depth: 2, searchDepth: 2 },
    contentHeading: false,
  })
}, {
  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
})

const adoption = computed(() => statutesAdoption(t, frontmatter))

type TocItem = {
  id: string
  depth: number
  text: string
  children?: TocItem[]
}

const links = computed(() => (document.value?.toc?.links ?? []) as TocItem[])

type MdNode = {
  type?: string
  tag?: string
  value?: string
  props?: { id?: string }
  children?: MdNode[]
}

function plain(node: MdNode): string {
  if (node.type === "text") {
    return node.value ?? ""
  }

  return (node.children ?? []).map(plain).join(" ")
}

const textById = computed(() => {
  const map = new Map<string, string>()
  const body = document.value?.body as { children?: MdNode[] } | undefined
  let current = ""

  for (const node of body?.children ?? []) {
    const id = node.props?.id

    if ((node.tag === "h2" || node.tag === "h3") && id) {
      current = id
      map.set(id, "")
      continue
    }

    if (!current) {
      continue
    }

    const text = plain(node).trim()

    if (text) {
      map.set(current, `${map.get(current) ?? ""} ${text}`.trim())
    }
  }

  return map
})

const searchLinks = computed(() => links.value.map(chapter => ({
  label: chapter.text,
  description: textById.value.get(chapter.id) || undefined,
  to: `/statutes#${chapter.id}`,
  children: chapter.children?.map(section => ({
    label: section.text,
    description: textById.value.get(section.id) || undefined,
    to: `/statutes#${section.id}`,
  })),
})))

const scrolled = ref(false)

function markScrolled() {
  scrolled.value = window.scrollY > 0
}

onMounted(() => {
  markScrolled()
  window.addEventListener("scroll", markScrolled, { passive: true })
  nuxtApp.hooks.callHook("page:loading:end")
})

onBeforeUnmount(() => {
  window.removeEventListener("scroll", markScrolled)
})

async function downloadPdf() {
  const html = article.value?.innerHTML
  if (!html || downloading.value) {
    return
  }

  downloading.value = true
  try {
    const org = t("footer.org", { number: "802551-0390" })
    await downloadStatutesPdf({
      html,
      title: t("statutes.title"),
      adoption: adoption.value,
      footer: adoption.value ? `${org} · ${adoption.value}` : org,
    })
  } finally {
    downloading.value = false
  }
}
</script>
