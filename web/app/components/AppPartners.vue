<template>
  <section
    v-if="partners.length"
    class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
  >
    <div class="grid items-center gap-10 md:grid-cols-3">
      <div>
        <p class="text-xs font-medium tracking-wide text-muted uppercase">
          {{ t("partners.caption") }}
        </p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-pretty text-highlighted">
          {{ t("partners.title") }}
        </h2>
        <p class="mt-4 max-w-sm text-pretty text-muted">
          {{ t("partners.intro") }}
        </p>
      </div>

      <div class="partner-banner md:col-span-2">
        <div class="partner-group">
          <component
            :is="partner.link ? 'a' : 'div'"
            v-for="partner in partners"
            :key="partner.id"
            class="partner"
            :href="partner.link || undefined"
            :rel="partner.link ? 'noopener noreferrer' : undefined"
            :target="partner.link ? '_blank' : undefined"
          >
            <img
              v-if="partner.icon"
              :alt="partner.title"
              class="partner-logo"
              :src="partner.icon"
            >
            <span class="partner-name">{{ partner.title }}</span>
          </component>
        </div>

        <div aria-hidden="true" class="partner-group">
          <component
            :is="partner.link ? 'a' : 'div'"
            v-for="partner in partners"
            :key="partner.id"
            class="partner"
            :href="partner.link || undefined"
            :rel="partner.link ? 'noopener noreferrer' : undefined"
            tabindex="-1"
            :target="partner.link ? '_blank' : undefined"
          >
            <img
              v-if="partner.icon"
              alt=""
              class="partner-logo"
              :src="partner.icon"
            >
            <span class="partner-name">{{ partner.title }}</span>
          </component>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Partner = {
  id: string
  title: string
  icon?: string
  link?: string | null
}

const { t } = useSiteI18n()
const partners = ref<Partner[]>([])

onMounted(async () => {
  try {
    const data = await $fetch<{ partners?: Partner[] }>("/config.json")
    partners.value = data.partners ?? []
  }
  catch {
    partners.value = []
  }
})
</script>

<style scoped>
.partner-banner {
  display: flex;
  overflow-x: clip;
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}

.partner-group {
  display: flex;
  flex: none;
  align-items: center;
  animation: partner-scroll 36s linear infinite;
}

.partner {
  display: flex;
  flex: none;
  align-items: center;
  gap: 0.5rem;
  padding-inline-end: 3rem;
  color: inherit;
  text-decoration: none;
}

.partner-logo {
  display: block;
  height: 40px;
  width: auto;
  max-width: 9rem;
  object-fit: contain;
}

.partner-name {
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5;
}

@media (max-width: 839.98px) {
  .partner-name {
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.43;
  }
}

@media (max-width: 599.98px) {
  .partner-name {
    display: none;
  }
}

@media (hover: hover) and (pointer: fine) {
  .partner-banner:hover .partner-group,
  .partner-banner:focus-within .partner-group {
    animation-play-state: paused;
  }
}

@keyframes partner-scroll {
  from {
    translate: 0;
  }

  to {
    translate: -100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .partner-banner {
    overflow: visible;
    flex-wrap: wrap;
    mask-image: none;
  }

  .partner-group {
    animation: none;
    flex-wrap: wrap;
    gap: 1.5rem 3rem;
  }

  .partner-group + .partner-group {
    display: none;
  }

  .partner {
    padding-inline-end: 0;
  }
}
</style>
