<template>
  <UHeader
    to="/"
    title="Zyner"
    toggle-side="left"
    :ui="{
      container: 'max-w-none justify-start!',
      left: 'lg:flex-none!',
      center: 'lg:ms-6',
      right: 'ms-auto lg:flex-none!',
    }"
  >
    <template #title>
      <img
        alt="Zyner logo"
        class="size-10 rounded-lg"
        height="40"
        width="40"
        src="https://s3.zyner.org/brand/logo.svg"
      >
    </template>

    <UNavigationMenu :external-icon="false" :items="items" />

    <template #right>
      <div class="flex items-center gap-2">
        <UButton
          class="hidden lg:inline-flex"
          icon="i-mdi-account-plus"
          :label="t('nav.join')"
          size="sm"
          to="/join"
        />
        <USelectMenu
          v-model="locale"
          class="w-auto!"
          color="neutral"
          :items="uiLocales"
          label-key="name"
          :search-input="false"
          size="sm"
          value-key="code"
          :ui="{ item: 'items-center' }"
        >
          <template #leading>
            <img
              alt=""
              class="block h-3 w-4"
              :src="flagSrc(locale)"
            >
          </template>

          <template #item-leading="{ item }">
            <img
              alt=""
              class="block h-3 w-4"
              :src="flagSrc(item.code)"
            >
          </template>
        </USelectMenu>
        <UColorModeSelect
          class="w-auto!"
          color="neutral"
          size="sm"
        />
      </div>
    </template>

    <template #body>
      <UNavigationMenu
        class="-mx-2.5"
        :external-icon="false"
        :items="menuItems"
        orientation="vertical"
      />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import { en, sv } from "@nuxt/ui/locale"

const { locale, t } = useSiteI18n()
const uiLocales = [en, sv]

function flagSrc(code: string) {
  const country = code === "en" ? "us" : "se"
  return `https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.9.0/flags/4x3/${country}.svg`
}

const items = computed(() => [
  { label: t("nav.home"), icon: "i-mdi-home", to: "/", exact: true },
  { label: t("nav.timeline"), icon: "i-mdi-format-list-text", to: "/timeline", exact: true },
  { label: t("nav.about"), icon: "i-mdi-file-document", to: "/statutes", exact: true },
])

const menuItems = computed(() => [
  ...items.value,
  { label: t("nav.join"), icon: "i-mdi-account-plus", to: "/join", exact: true },
])
</script>
