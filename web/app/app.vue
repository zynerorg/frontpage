<script setup lang="ts">
import { en, sv } from "@nuxt/ui/locale"

const { locale } = useSiteI18n()
const uiLocale = computed(() => locale.value === "en" ? en : sv)

useHead({
  htmlAttrs: {
    lang: () => locale.value,
  },
})
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
