<template>
  <section class="relative">
    <div class="absolute inset-y-0 right-0 hidden w-1/2 md:block">
      <img
        :alt="t('hero.image_alt')"
        class="size-full object-cover"
        src="https://s3.zyner.org/frontpage/assets/hero.png"
      >
      <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--ui-bg)_0%,transparent_34%)]" />
    </div>

    <div class="relative px-4 py-16 sm:px-6 lg:px-8 md:flex md:min-h-[40rem] md:w-1/2 md:items-center md:justify-center">
      <div class="w-full max-w-xl">
        <h1 class="text-4xl font-bold tracking-tight text-pretty text-highlighted md:text-5xl">
          {{ t("hero.title") }}
        </h1>

        <p class="mt-4 text-lg text-pretty text-muted">
          {{ t("hero.subtitle") }}
        </p>

        <ul class="mt-8 space-y-3">
          <li
            v-for="point in points"
            :key="point.key"
            class="flex items-center gap-3"
          >
            <UIcon class="size-5 shrink-0 text-primary" :name="point.icon" />
            <span>{{ point.text }}</span>
          </li>
        </ul>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <UButton
            color="primary"
            icon="i-mdi-account-plus"
            :label="t('hero.btn_join')"
            to="/join"
          />

          <UDropdownMenu
            :external-icon="false"
            :items="communities"
          >
            <UButton
              color="neutral"
              :label="t('hero.btn_community')"
              trailing-icon="i-mdi-chevron-down"
              variant="soft"
            />
          </UDropdownMenu>
        </div>

        <p class="mt-3 text-sm text-pretty text-muted">
          {{ t("hero.payment") }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useSiteI18n()

const points = computed(() => [
  { key: "community", icon: "i-mdi-account-multiple", text: t("hero.points.community") },
  { key: "infra", icon: "i-mdi-server", text: t("hero.points.infra") },
  { key: "oss", icon: "i-mdi-open-source-initiative", text: t("hero.points.oss") },
])

const communities = computed(() => [[
  { label: t("hero.bridge"), type: "label" as const },
  {
    label: t("hero.community.discord"),
    icon: "i-fa6-brands:discord",
    to: "https://go.zyner.org/discord",
    target: "_blank",
  },
  {
    label: t("hero.community.fluxer"),
    icon: "i-simple-icons:fluxer",
    to: "https://go.zyner.org/fluxer",
    target: "_blank",
  },
]])
</script>
