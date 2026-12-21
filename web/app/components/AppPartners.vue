<template>
  <section
    v-if="partners.length"
    class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
  >
    <div class="grid items-center gap-10 md:grid-cols-3">
      <UPageHeader
        class="border-0 py-0"
        :as="{ title: 'h2' }"
        :description="t('partners.intro')"
        :headline="t('partners.caption')"
        :title="t('partners.title')"
      />

      <UMarquee
        class="partner-marquee md:col-span-2"
        overlay
        pause-on-hover
        :repeat="2"
        style="--duration: 36s"
      >
        <component
          :is="partner.link ? PartnerLink : 'div'"
          v-for="partner in partners"
          :key="partner.id"
          class="flex shrink-0 items-center gap-2"
          :class="partner.link ? 'text-default hover:text-default' : undefined"
          v-bind="partner.link ? { to: partner.link, target: '_blank', rel: 'noopener noreferrer' } : {}"
        >
          <img
            v-if="partner.icon"
            :alt="partner.title"
            class="h-10 w-auto max-w-36 object-contain"
            :src="partner.icon"
          >
          <span class="hidden text-sm sm:inline md:text-base md:font-medium">{{ partner.title }}</span>
        </component>
      </UMarquee>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useSiteI18n()
const { config } = useWebConfig()
const partners = computed(() => config.value.partners)
const PartnerLink = resolveComponent("ULink")
</script>

<style scoped>
.partner-marquee:focus-within :deep([data-slot="content"]) {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .partner-marquee.partner-marquee {
    overflow: visible;
    flex-wrap: wrap;
  }

  .partner-marquee.partner-marquee::before,
  .partner-marquee.partner-marquee::after {
    display: none;
  }

  .partner-marquee :deep([data-slot="content"]) {
    width: auto;
    min-width: 0;
    flex-wrap: wrap;
    row-gap: 1.5rem;
    animation: none;
  }

  .partner-marquee :deep([data-slot="content"] + [data-slot="content"]) {
    display: none;
  }
}
</style>
