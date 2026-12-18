<template>
  <v-container v-if="partners.length" class="py-6 py-md-12">
    <v-row align="center">
      <v-col cols="12" md="4">
        <p class="text-label-medium text-uppercase text-medium-emphasis">
          {{ t("partners.caption") }}
        </p>

        <p class="text-headline-medium font-weight-bold mt-2">
          {{ t("partners.title") }}
        </p>

        <p class="section-intro text-body-medium mt-4">
          {{ t("partners.intro") }}
        </p>
      </v-col>

      <v-col cols="12" md="8">
        <div class="partner-banner">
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
              />

              <span class="partner-name text-title-medium">{{ partner.title }}</span>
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
              :target="partner.link ? '_blank' : undefined"
              tabindex="-1"
            >
              <img
                v-if="partner.icon"
                alt=""
                class="partner-logo"
                :src="partner.icon"
              />

              <span class="partner-name text-title-medium">{{ partner.title }}</span>
            </component>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import type { Partner } from "@/config";
import { useI18n } from "vue-i18n";

defineProps<{
  partners: Partner[];
}>();

const { t } = useI18n();
</script>

<style scoped>
.section-intro {
  max-width: 24rem;
}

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

@media (max-width: 839.98px) {
  .partner-name {
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.4285714286;
    letter-spacing: 0.0178571429em;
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
