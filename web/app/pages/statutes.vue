<template>
  <section class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <UPageHeader
      :description="adoption"
      :title="t('statutes.title')"
    >
      <template #links>
        <UButton
          icon="i-mdi-file-pdf-box"
          :label="t('statutes.download')"
          :loading="exporting"
          size="sm"
          variant="soft"
          @click="exportPdf"
        />
      </template>
    </UPageHeader>

    <article class="statutes mt-10" lang="sv">
      <MDC :value="body" />
    </article>
  </section>
</template>

<script setup lang="ts">
import source from "~/content/stadgar.md?raw"
import { splitFrontmatter } from "~/stadgar/frontmatter"
import { downloadStatutesPdf } from "~/stadgar/pdf"

const { t } = useSiteI18n()
const exporting = ref(false)
const { frontmatter, body: markdown } = splitFrontmatter(source)
const adopted = frontmatter.adopted
const meeting = frontmatter.meeting
const body = markdown.replace(/^(#{1,5}) /gm, "#$1 ")

const adoption = computed(() => {
  if (!adopted) {
    return ""
  }

  switch (meeting) {
    case "ordinary": {
      return t("statutes.adopted.ordinary", { date: adopted })
    }
    case "extraordinary": {
      return t("statutes.adopted.extraordinary", { date: adopted })
    }
    default: {
      return ""
    }
  }
})

async function exportPdf() {
  exporting.value = true

  try {
    await downloadStatutesPdf(source, t("statutes.title"), adoption.value)
  }
  finally {
    exporting.value = false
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
