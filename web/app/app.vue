<script setup lang="ts">
import { en, sv } from "@nuxt/ui/locale"

const { locale } = useI18n()
const head = useLocaleHead()
const uiLocale = computed(() => locale.value === "en" ? en : sv)
const { canonical, discordEmbed, image, page } = usePageSeo()

useHead(() => ({
  htmlAttrs: {
    lang: head.value.htmlAttrs.lang,
    dir: head.value.htmlAttrs.dir,
  },
  link: [...(head.value.link ?? [])],
  meta: [
    { name: "googlebot", content: "notranslate" },
    ...(head.value.meta ?? []),
  ],
  script: [
    {
      id: "discord:component-embed",
      type: "application/json",
      innerHTML: discordEmbed.value,
    },
  ],
}))

useSeoMeta({
  title: () => page.value.documentTitle,
  description: () => page.value.description,
  keywords: "Zyner, IT, förening, IT-intresse, kunskap, nätverk",
  author: "Zyner",
  robots: "index, follow",
  ogType: "website",
  ogTitle: () => page.value.title,
  ogDescription: () => page.value.description,
  ogUrl: () => canonical.value,
  ogSiteName: "Zyner",
  ogImage: image,
  ogImageSecureUrl: image,
})
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
