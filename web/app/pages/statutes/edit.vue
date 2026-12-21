<template>
  <section>
    <UPageHeader
      :description="t('statutes.propose_help')"
      :title="t('statutes.propose_title')"
    >
      <template #links>
        <UButton
          icon="i-mdi-content-copy"
          :label="copied ? t('statutes.copied') : t('statutes.copy')"
          size="sm"
          @click="copyMarkdown"
        />
        <UButton
          :disabled="draft === source"
          :label="t('statutes.reset')"
          size="sm"
          variant="ghost"
          @click="draft = source"
        />
      </template>
    </UPageHeader>

    <div class="mt-10 grid items-start gap-8 lg:grid-cols-2">
      <UTextarea
        v-model="draft"
        :aria-label="t('statutes.propose_title')"
        class="w-full font-mono text-sm"
        :rows="28"
      />

      <div>
        <p v-if="adoption" class="mb-6 text-sm text-muted">
          {{ adoption }}
        </p>
        <p class="mb-3 text-sm text-muted">
          {{ t("statutes.preview") }}
        </p>
        <article class="statutes" lang="sv">
          <MDCRenderer v-if="preview?.body" :body="preview.body" />
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import source from "~/content/stadgar.md?raw"
import { splitFrontmatter, statutesAdoption, statutesBody } from "~/stadgar/frontmatter"

const { t } = useSiteI18n()
const draft = ref(source)
const copied = ref(false)

const { data: publishedPreview } = await useAsyncData("statutes-edit-preview", async () => {
  const { parseMarkdown } = await import("@nuxtjs/mdc/runtime")
  const { body } = splitFrontmatter(source)
  return parseMarkdown(statutesBody(body), {
    highlight: false,
    toc: false,
    contentHeading: false,
  })
})

const preview = ref(publishedPreview.value)
const frontmatter = computed(() => splitFrontmatter(draft.value).frontmatter)
const adoption = computed(() => statutesAdoption(t, frontmatter.value))

let renderId = 0
let timer: ReturnType<typeof setTimeout> | undefined

async function render(markdown: string) {
  const id = ++renderId
  const { body } = splitFrontmatter(markdown)

  try {
    const { parseMarkdown } = await import("@nuxtjs/mdc/runtime")
    const parsed = await parseMarkdown(statutesBody(body), {
      highlight: false,
      toc: false,
      contentHeading: false,
    })

    if (id === renderId) {
      preview.value = parsed
    }
  }
  catch {
    if (id === renderId) {
      preview.value = null
    }
  }
}

watch(draft, (markdown) => {
  clearTimeout(timer)

  if (markdown === source) {
    preview.value = publishedPreview.value
    return
  }

  timer = setTimeout(() => {
    void render(markdown)
  }, 200)
})

onBeforeUnmount(() => {
  clearTimeout(timer)
})

async function copyMarkdown() {
  await navigator.clipboard.writeText(draft.value)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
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
