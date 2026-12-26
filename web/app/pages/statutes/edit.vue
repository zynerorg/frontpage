<template>
  <section>
    <UPageHeader :title="$t('statutes.propose_title')">
      <template #description>
        {{ help.before }}<a
          class="underline hover:text-default"
          :href="statutesFileUrl"
          rel="noopener noreferrer"
          target="_blank"
        >{{ statutesFile }}</a>{{ help.after }}
      </template>
      <template #links>
        <UButton
          icon="i-mdi-content-copy"
          :label="copied ? $t('statutes.copied') : $t('statutes.copy')"
          size="sm"
          @click="copyMarkdown"
        />
        <UButton
          :disabled="bodyDraft === publishedBody"
          :label="$t('statutes.reset')"
          size="sm"
          variant="ghost"
          @click="reset"
        />
      </template>
    </UPageHeader>

    <UPageBody>
      <ClientOnly>
        <div
          ref="root"
          class="statutes-editor rounded-md border border-default"
          :class="{ dark: isDark }"
        />
      </ClientOnly>
    </UPageBody>
  </section>
</template>

<script setup lang="ts">
import type { Crepe, CrepeLocale } from "@milkdown/crepe"
import "@milkdown/crepe/theme/common/style.css"
import "@milkdown/crepe/theme/frame.css"
import source from "~/content/stadgar.md?raw"
import { splitFrontmatter } from "~/stadgar/frontmatter"

const swedishLocale = {
  "common.confirm": "Bekräfta",
  "placeholder.text": "Skriv här...",
  "format.bold": "Fet",
  "format.italic": "Kursiv",
  "format.strikethrough": "Genomstruken",
  "format.inlineCode": "Kod",
  "format.inlineMath": "Matematik",
  "format.link": "Länk",
  "block.paragraph": "Stycke",
  "block.heading1": "Kapitel",
  "block.heading2": "Paragraf",
  "block.heading3": "Rubrik 3",
  "block.heading4": "Rubrik 4",
  "block.heading5": "Rubrik 5",
  "block.heading6": "Rubrik 6",
  "block.quote": "Citat",
  "block.divider": "Linje",
  "block.bulletList": "Punktlista",
  "block.orderedList": "Numrerad lista",
  "block.taskList": "Checklista",
  "block.image": "Bild",
  "block.table": "Tabell",
  "block.codeBlock": "Kodblock",
  "block.mathBlock": "Matematik",
  "slashMenu.textGroup": "Text",
  "slashMenu.listGroup": "Lista",
  "slashMenu.advancedGroup": "Avancerat",
  "slashMenu.text": "Text",
  "slashMenu.bulletList": "Punktlista",
  "slashMenu.orderedList": "Numrerad lista",
  "slashMenu.taskList": "Checklista",
  "slashMenu.codeBlock": "Kod",
  "slashMenu.math": "Matematik",
  "blockHandle.add": "Lägg till",
  "link.placeholder": "Klistra in länk...",
  "link.copy": "Kopiera länk",
  "link.edit": "Redigera länk",
  "link.remove": "Ta bort länk",
  "image.upload": "Ladda upp",
  "image.uploadFile": "Ladda upp fil",
  "image.pasteLink": "eller klistra in länk",
  "image.caption": "Bildtext",
  "code.searchLanguage": "Sök språk",
  "code.noResult": "Inget resultat",
  "code.noLanguage": "Text",
  "code.copy": "Kopiera",
  "code.edit": "Redigera",
  "code.hide": "Dölj",
  "code.preview": "Förhandsvisning",
  "code.previewLoading": "Laddar...",
  "table.addRow": "Lägg till rad",
  "table.addColumn": "Lägg till kolumn",
  "table.deleteRow": "Ta bort rad",
  "table.deleteColumn": "Ta bort kolumn",
  "table.alignLeft": "Vänsterställ",
  "table.alignCenter": "Centrera",
  "table.alignRight": "Högerställ",
} satisfies Partial<CrepeLocale>

const statutesFile = "web/app/content/stadgar.md"
const statutesFileUrl = "https://github.com/zynerorg/frontpage/blob/main/web/app/content/stadgar.md"

const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const title = computed(() => $t("pages.statutes-edit.title"))
const description = computed(() => $t("pages.statutes-edit.description"))

useSeoMeta({
  description,
  ogDescription: description,
  ogTitle: title,
  twitterDescription: description,
})

useHead(() => ({
  script: [
    discordPreview({
      title: title.value,
      description: description.value,
      pageUrl: `https://zyner.org${route.path}`,
      joinLabel: $t("nav.join"),
      joinUrl: `https://zyner.org${localePath("/join")}`,
      aboutLabel: $t("nav.about"),
      aboutUrl: `https://zyner.org${localePath("/statutes")}`,
    }),
  ],
}))
const help = computed(() => {
  const text = $t("statutes.propose_help")
  const index = text.indexOf(statutesFile)

  if (index === -1) {
    return { before: text, after: "" }
  }

  return {
    before: text.slice(0, index),
    after: text.slice(index + statutesFile.length),
  }
})
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === "dark")
const published = splitFrontmatter(source)
const frontmatterText = source.slice(0, source.length - published.body.length)
const publishedBody = published.body
const bodyDraft = ref(publishedBody)
const copied = ref(false)
const root = useTemplateRef("root")
let crepe: Crepe | null = null
let ready = false
let disposed = false

function editorLocale() {
  return locale.value === "sv" ? swedishLocale : {}
}

function currentBody() {
  return crepe?.getMarkdown() ?? bodyDraft.value
}

function documentMarkdown() {
  const body = currentBody()
  return `${frontmatterText}${body.endsWith("\n") ? body : `${body}\n`}`
}

async function copyMarkdown() {
  bodyDraft.value = currentBody()
  await navigator.clipboard.writeText(documentMarkdown())
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

function reset() {
  crepe?.setMarkdown(publishedBody)
  bodyDraft.value = publishedBody
}

watch(locale, () => {
  crepe?.setLocale(editorLocale())
})

watch(root, (element) => {
  if (!element || crepe || disposed) {
    return
  }

  void mount(element)
})

async function mount(element: HTMLElement) {
  const { Crepe: CrepeEditor } = await import("@milkdown/crepe")

  if (disposed || root.value !== element) {
    return
  }

  const editor = new CrepeEditor({
    root: element,
    defaultValue: publishedBody,
    preserveSource: true,
    ariaLabel: $t("statutes.propose_title"),
    locale: editorLocale(),
    features: {
      [CrepeEditor.Feature.TopBar]: true,
      [CrepeEditor.Feature.AI]: false,
    },
  })

  editor.on((listener) => {
    listener.markdownUpdated((_ctx, markdown) => {
      bodyDraft.value = markdown
    })
  })

  crepe = editor
  await editor.create()

  if (disposed) {
    await editor.destroy()
    crepe = null
    return
  }

  ready = true
}

onBeforeUnmount(() => {
  disposed = true

  if (ready) {
    void crepe?.destroy()
    crepe = null
    ready = false
  }
})
</script>

<style scoped>
.statutes-editor :deep(.milkdown) {
  --crepe-font-title: inherit;
  --crepe-font-default: inherit;
  background: var(--crepe-color-background);
  color: var(--crepe-color-on-background);
  border-radius: inherit;
}

.statutes-editor.dark :deep(.milkdown) {
  --crepe-color-background: #1a1a1a;
  --crepe-color-on-background: #e6e6e6;
  --crepe-color-surface: #121212;
  --crepe-color-surface-low: #1c1c1c;
  --crepe-color-on-surface: #d1d1d1;
  --crepe-color-on-surface-variant: #a9a9a9;
  --crepe-color-outline: #757575;
  --crepe-color-primary: #b5b5b5;
  --crepe-color-secondary: #4d4d4d;
  --crepe-color-on-secondary: #d6d6d6;
  --crepe-color-inverse: #e5e5e5;
  --crepe-color-on-inverse: #2a2a2a;
  --crepe-color-inline-code: #ff6666;
  --crepe-color-error: #ff6666;
  --crepe-color-hover: #232323;
  --crepe-color-selected: #2f2f2f;
  --crepe-color-inline-area: #2b2b2b;
}

.statutes-editor :deep(.milkdown-top-bar) {
  top: var(--ui-header-height, 4rem);
  z-index: 40;
  border-radius: inherit inherit 0 0;
}

.statutes-editor :deep(.editor) {
  min-height: 32rem;
}
</style>
