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
    <div class="flex min-h-dvh flex-col">
      <AppHeader />
      <UMain class="min-h-0! flex-1">
        <NuxtPage />
      </UMain>
      <AppFooter />
    </div>
  </UApp>
</template>
