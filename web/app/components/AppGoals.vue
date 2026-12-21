<template>
  <section class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <div>
        <p class="text-xs font-medium tracking-wide text-muted uppercase">
          {{ t("goals.caption") }}
        </p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-pretty text-highlighted">
          {{ t("goals.title") }}
        </h2>
        <p class="mt-4 max-w-sm text-pretty text-muted">
          {{ t("goals.intro") }}
        </p>
      </div>

      <ul class="grid gap-8 sm:grid-cols-2 md:col-span-2">
        <li
          v-for="item in features"
          :key="item.key"
          class="flex gap-4"
        >
          <UIcon class="mt-1 size-5 shrink-0 text-primary" :name="item.icon" />
          <div>
            <p class="font-semibold text-highlighted">
              {{ item.title }}
            </p>
            <p class="mt-1 text-pretty text-muted">
              {{ item.subtitle }}
            </p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useSiteI18n()

const features = computed(() => [
  { key: "f1", icon: "i-mdi-school", title: t("features.f1.title"), subtitle: t("features.f1.subtitle") },
  { key: "f2", icon: "i-mdi-server", title: t("features.f2.title"), subtitle: t("features.f2.subtitle") },
  { key: "f3", icon: "i-mdi-account-group", title: t("features.f3.title"), subtitle: t("features.f3.subtitle") },
  { key: "f4", icon: "i-mdi-file-code", title: t("features.f4.title"), subtitle: t("features.f4.subtitle") },
])
</script>
