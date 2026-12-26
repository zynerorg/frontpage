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
        <MDCRenderer v-if="document?.body" :body="document.body" />
      </article>
    </UPageBody>

    <template #right>
      <UContentToc
        highlight
        highlight-variant="circuit"
        :links="links"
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
        :content="{ onCloseAutoFocus: (event: Event) => event.preventDefault() }"
        :fuse="{ resultLimit: 40 }"
        :links="searchLinks"
      />
    </ClientOnly>
</template>

<script setup lang="ts">
import source from "~/content/stadgar.md?raw"
import { splitFrontmatter, statutesAdoption, statutesBody } from "~/stadgar/frontmatter"
import { downloadStatutesPdf } from "~/stadgar/pdf"

const localePath = useLocalePath()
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

const adoption = computed(() => statutesAdoption($t, frontmatter))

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

const route = useRoute()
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
const { open: searchOpen } = useContentSearch()
let hashAtOpen = ""

watch([searchOpen, () => route.hash], ([isOpen, hash], previous) => {
  if (isOpen) {
    hashAtOpen = hash
    return
  }

  if (!hash || hash === hashAtOpen || (previous?.[0] === false && previous[1] === hash)) {
    return
  }

  nextTick(() => {
    requestAnimationFrame(() => {
      window.document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    })
  })
})

const searchLinks = computed(() => links.value.map(chapter => ({
  label: chapter.text,
  description: textById.value.get(chapter.id) || undefined,
  to: `${localePath("/statutes")}#${chapter.id}`,
  children: chapter.children?.map(section => ({
    label: section.text,
    description: textById.value.get(section.id) || undefined,
    to: `${localePath("/statutes")}#${section.id}`,
  })),
})))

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
