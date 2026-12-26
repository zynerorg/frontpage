<template>
  <UHeader
    :to="localePath('/')"
    title="Zyner"
    toggle-side="left"
    :ui="{
      container: 'justify-start!',
      left: 'lg:flex-none!',
      title: 'items-center gap-3',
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
      <span class="hidden lg:inline">Zyner</span>
    </template>

    <UNavigationMenu :external-icon="false" :items="items" />

    <template #right>
      <div class="flex items-center gap-2">
        <UButton
          class="shrink-0"
          icon="i-mdi-account-plus"
          :label="$t('nav.join')"
          size="sm"
          :to="localePath('/join')"
        />
        <UDropdownMenu
          :content="{ align: 'end' }"
          :external-icon="false"
          :items="settingsItems"
        >
          <template #default="{ open }">
            <UButton
              :aria-label="$t('nav.settings')"
              class="group"
              color="neutral"
              icon="i-mdi-cog"
              size="sm"
              square
              :title="$t('nav.settings')"
              :ui="{ leadingIcon: open ? 'origin-center transition-transform duration-300 ease-out rotate-180' : 'origin-center transition-transform duration-300 ease-out group-hover:rotate-180' }"
              variant="outline"
            />
          </template>

          <template #item-leading="{ item }">
            <UIcon
              v-if="item.flag"
              class="block h-3 w-4 shrink-0"
              :name="flagIcon(item.flag)"
            />
            <UIcon
              v-else-if="item.icon"
              class="size-5 shrink-0"
              :name="item.icon"
            />
          </template>
        </UDropdownMenu>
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

const route = useRoute()
const { locale } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()
const uiLocales = [en, sv]

const themes = [
  { label: "nav.theme_system", icon: "i-mdi-monitor", value: "system" },
  { label: "nav.theme_light", icon: "i-mdi-white-balance-sunny", value: "light" },
  { label: "nav.theme_dark", icon: "i-mdi-weather-night", value: "dark" },
] as const

const settingsItems = computed(() => [
  { type: "label" as const, label: $t("nav.language") },
  ...uiLocales.map(item => ({
    label: item.name,
    flag: item.code,
    type: "checkbox" as const,
    checked: locale.value === item.code,
    onSelect: (event: Event) => event.preventDefault(),
    onUpdateChecked: () => {
      void navigateTo(localePath({
        name: route.name,
        params: route.params,
        query: route.query,
        hash: route.hash,
      }, item.code))
    },
  })),
  { type: "separator" as const },
  { type: "label" as const, label: $t("nav.theme") },
  ...themes.map(theme => ({
    label: $t(theme.label),
    icon: theme.icon,
    type: "checkbox" as const,
    checked: colorMode.preference === theme.value,
    onSelect: (event: Event) => event.preventDefault(),
    onUpdateChecked: () => {
      colorMode.preference = theme.value
    },
  })),
])

const items = computed(() => [
  { label: $t("nav.home"), icon: "i-mdi-home", to: localePath("/"), exact: true },
  { label: $t("nav.timeline"), icon: "i-mdi-format-list-text", to: localePath("/timeline"), exact: true },
  { label: $t("nav.about"), icon: "i-mdi-file-document", to: localePath("/statutes"), exact: true },
])

const menuItems = computed(() => [
  ...items.value,
  { label: $t("nav.join"), icon: "i-mdi-account-plus", to: localePath("/join"), exact: true },
])
</script>
