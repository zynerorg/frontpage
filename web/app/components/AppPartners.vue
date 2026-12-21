<template>
  <section
    v-if="partners.length"
    class="py-16 lg:py-24"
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
          v-if="showToggle"
          class="mt-4 px-0"
          color="primary"
          variant="link"
          :label="expanded && hasPopular ? t('partners.show_less') : t('partners.show_all', { count: hiddenCount })"
          @click="hasPopular && (expanded = !expanded)"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useSiteI18n()
const { config } = useWebConfig()
const expanded = ref(false)
const partners = computed(() => config.value.partners)
const hasPopular = computed(() => partners.value.some(partner => partner.popular))
const visiblePartners = computed(() => {
  if (!hasPopular.value || expanded.value) {
    return partners.value
  }

  return partners.value.filter(partner => partner.popular)
})
const hiddenCount = computed(() => {
  if (!hasPopular.value) {
    return partners.value.length
  }

  return partners.value.filter(partner => !partner.popular).length
})
const showToggle = computed(() => hasPopular.value ? hiddenCount.value > 0 : partners.value.length > 0)
</script>
