<template>
  <UPageHeader
    :description="adoption"
    :title="$t('statutes.title')"
    :ui="{
      container: 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4',
      wrapper: 'contents!',
      title: 'col-start-1 row-start-1 self-center',
      description: 'col-span-2 row-start-2 mt-0! text-wrap max-lg:text-sm lg:col-span-1 lg:col-start-1',
      links: 'col-start-2 row-start-1 justify-end self-center lg:row-span-2 lg:row-start-1 lg:justify-center',
    }"
  >
    <template #links>
      <UButton
        class="lg:hidden"
        :aria-label="$t('statutes.download')"
        color="neutral"
        icon="i-mdi-file-pdf-box"
        :loading="downloading"
        square
        variant="outline"
        @click="downloadPdf"
      />
      <UButton
        class="max-lg:hidden"
        icon="i-mdi-file-pdf-box"
        :label="$t('statutes.download')"
        :loading="downloading"
        @click="downloadPdf"
      />
      <UButton
        class="lg:hidden"
        :aria-label="$t('statutes.propose')"
        color="neutral"
        icon="i-mdi-pencil"
        square
        :to="localePath('/statutes/edit')"
        variant="outline"
      />
      <UButton
        class="max-lg:hidden"
        :label="$t('statutes.propose')"
        :to="localePath('/statutes/edit')"
        variant="outline"
      />
      <UContentSearchButton class="lg:hidden" variant="outline" />
    </template>
  </UPageHeader>

  <UPage>
    <UPageBody>
      <article lang="sv-SE" ref="article">
        <ContentRenderer v-if="document" :value="document" />
      </article>
    </UPageBody>

    <template #right>
      <UContentToc
        highlight
        highlight-variant="circuit"
        :links="document?.body?.toc?.links ?? []"
        :ui="{ top: 'mb-4 max-lg:hidden' }"
      >
        <template #top>
          <UContentSearchButton block class="max-lg:hidden" :collapsed="false" />
        </template>
      </UContentToc>
    </template>
  </UPage>

  <ClientOnly>
      <UContentSearch
        :color-mode="false"
        :content="{ onCloseAutoFocus: onSearchClose }"
        :fuse="{ resultLimit: 40 }"
        :groups="groups"
      />
    </ClientOnly>
</template>

<script setup lang="ts">
import { statutesAdoption } from "~/stadgar/frontmatter"
import { downloadStatutesPdf } from "~/stadgar/pdf"

const localePath = useLocalePath()
const article = useTemplateRef("article")
const downloading = ref(false)

const { data: document } = await useAsyncData("statutes-document", () =>
  queryCollection("statutes").first(),
)

const adoption = computed(() => statutesAdoption($t, {
  adopted: document.value?.adopted ?? "",
  meeting: document.value?.meeting ?? "",
}))

const { data: sections } = await useAsyncData("statutes-search", () =>
  queryCollectionSearchSections("statutes"),
)

const groups = computed(() => [{
  id: "statutes",
  items: (sections.value ?? [])
    .filter(section => section.id.includes("#"))
    .map(section => {
      const prefix = section.titles.slice(1).filter(Boolean)

      return {
        label: section.title,
        suffix: section.content,
        prefix: prefix.length ? `${prefix.join(" > ")} >` : undefined,
        to: section.id.replace(/^\/statutes/, localePath("/statutes")),
        icon: "i-lucide-hash",
      }
    }),
}])

const route = useRoute()

function onSearchClose(event: Event) {
  event.preventDefault()
  const id = decodeURIComponent(route.hash.slice(1))
  if (!id) {
    return
  }

  nextTick(() => {
    requestAnimationFrame(() => {
      window.document.getElementById(id)?.scrollIntoView()
    })
  })
}

const title = computed(() => $t("pages.statutes.title"))

useSeoMeta({
  description: adoption,
  ogDescription: adoption,
  ogTitle: title,
  twitterDescription: adoption,
})

useHead(() => ({
  script: [
    discordPreview({
      title: title.value,
      description: adoption.value,
      pageUrl: `https://zyner.org${route.path}`,
      joinLabel: $t("nav.join"),
      joinUrl: `https://zyner.org${localePath("/join")}`,
      aboutLabel: $t("nav.about"),
      aboutUrl: `https://zyner.org${localePath("/statutes")}`,
    }),
  ],
}))

async function downloadPdf() {
  const html = article.value?.innerHTML
  if (!html || downloading.value) {
    return
  }

  downloading.value = true
  try {
    const org = $t("footer.org", { number: "802551-0390" })
    await downloadStatutesPdf({
      html,
      title: $t("statutes.title"),
      adoption: adoption.value,
      footer: adoption.value ? `${org} · ${adoption.value}` : org,
    })
  } finally {
    downloading.value = false
  }
}
</script>
