<script setup lang="ts">
import { en, sv } from "@nuxt/ui/locale"

const { locale } = useSiteI18n()
const uiLocale = computed(() => locale.value === "en" ? en : sv)
const { canonical, discordEmbed, image, page } = usePageSeo()

useHead({
  htmlAttrs: {
    lang: () => locale.value,
  },
  link: [
    { rel: "canonical", href: () => canonical.value },
  ],
  meta: [
    { name: "googlebot", content: "notranslate" },
  ],
  script: [
    {
      id: "discord:component-embed",
      type: "application/json",
      innerHTML: () => discordEmbed.value,
    },
  ],
})

useSeoMeta({
  title: () => page.value.documentTitle,
  description: () => page.value.description,
  keywords: "Zyner, IT, förening, IT-intresse, kunskap, nätverk",
  author: "Zyner",
  robots: "index, follow",
  ogLocale: () => locale.value === "en" ? "en_US" : "sv_SE",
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
