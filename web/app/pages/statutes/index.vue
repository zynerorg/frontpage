<template>
  <section>
    <div class="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_18rem]">
      <UPageHeader
        class="order-1 md:col-start-1 md:row-start-1"
        :description="adoption"
        :title="t('statutes.title')"
      >
        <template #links>
          <UButton
            icon="i-mdi-file-pdf-box"
            :label="t('statutes.download')"
            :loading="downloading"
            size="sm"
            variant="soft"
            @click="downloadPdf"
          />
          <UButton
            :label="t('statutes.propose')"
            size="sm"
            to="/statutes/edit"
            variant="ghost"
          />
        </template>
      </UPageHeader>

      <UContentToc
        class="order-2 md:col-start-2 md:row-span-2 md:row-start-1"
        highlight
        highlight-variant="circuit"
        :links="links"
      />

      <article class="order-3 min-w-0 md:col-start-1 md:row-start-2" lang="sv" ref="article">
        <MDCRenderer v-if="document?.body" :body="document.body" />
      </article>
    </div>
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

onMounted(() => {
  nuxtApp.hooks.callHook("page:loading:end")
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
