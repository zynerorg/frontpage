<template>
  <section class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <UPageHeader
        class="border-0 py-0"
        :as="{ title: 'h2' }"
        :description="t('goals.intro')"
        :headline="t('goals.caption')"
        :title="t('goals.title')"
      />

      <ul class="grid gap-8 sm:grid-cols-2 md:col-span-2">
        <UPageFeature
          v-for="item in features"
          :key="item.key"
          as="li"
          :description="item.subtitle"
          :icon="item.icon"
          :title="item.title"
        />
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
