<template>
  <section>
    <UPageHeader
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

    <article ref="article" class="statutes mt-10" lang="sv">
      <MDCRenderer v-if="document?.body" :body="document.body" />
    </article>
  </section>
</template>

<script setup lang="ts">
import source from "~/content/stadgar.md?raw"
import { splitFrontmatter, statutesAdoption, statutesBody } from "~/stadgar/frontmatter"
import { downloadStatutesPdf } from "~/stadgar/pdf"

const { t } = useSiteI18n()
const article = useTemplateRef("article")
const downloading = ref(false)
const { frontmatter, body: markdown } = splitFrontmatter(source)
const statutesMarkdown = statutesBody(markdown)

const { data: document } = await useAsyncData("statutes-document", async () => {
  if (import.meta.client) {
    return null
  }

  const { parseMarkdown } = await import("@nuxtjs/mdc/runtime")
  return parseMarkdown(statutesMarkdown, {
    highlight: false,
    toc: false,
    contentHeading: false,
  })
}, {
  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
})

const adoption = computed(() => statutesAdoption(t, frontmatter))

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

<style scoped>
.statutes :deep(h2:not(:first-of-type)) {
  border-top: 1px solid var(--ui-border);
  padding-top: 1.5rem;
}

.statutes :deep(h2:first-of-type) {
  margin-top: 0;
}
</style>
