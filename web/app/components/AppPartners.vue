<template>
  <section
    v-if="partners.length"
    class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
  >
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <UPageHeader
        class="border-0 py-0"
        :as="{ title: 'h2' }"
        :description="t('partners.intro')"
        :headline="t('partners.caption')"
        :title="t('partners.title')"
      />

      <div class="md:col-span-2">
        <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <UPageCard
            v-for="partner in visiblePartners"
            :key="partner.id"
            as="li"
            :rel="partner.link ? 'noopener noreferrer' : undefined"
            :target="partner.link ? '_blank' : undefined"
            :title="partner.title"
            :to="partner.link || undefined"
            variant="soft"
          >
            <template v-if="partner.icon" #leading>
              <img
                alt=""
                class="h-10 w-auto max-w-full object-contain"
                :src="partner.icon"
              >
            </template>
          </UPageCard>
        </ul>

        <UButton
          v-if="hiddenCount"
          class="mt-4 px-0"
          color="primary"
          variant="link"
          :label="expanded ? t('partners.show_less') : t('partners.show_all', { count: hiddenCount })"
          @click="expanded = !expanded"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const popularIds = ["31173", "fluxerhost", "cachyos", "pelican", "fluxerapp"]

const { t } = useSiteI18n()
const { config } = useWebConfig()
const expanded = ref(false)
const partners = computed(() => config.value.partners)
const visiblePartners = computed(() => {
  if (expanded.value) {
    return partners.value
  }

  const popular = new Set(popularIds)

  return partners.value.filter(partner => popular.has(partner.id))
})
const hiddenCount = computed(() => {
  const popular = new Set(popularIds)

  return partners.value.filter(partner => !popular.has(partner.id)).length
})
</script>
