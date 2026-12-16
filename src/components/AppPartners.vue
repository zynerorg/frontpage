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
      </v-col>

      <v-col cols="12" md="8">
        <div class="partner-banner">
          <div class="partner-track">
            <div v-for="copy in copies" :key="copy" class="partner-group">
              <v-tooltip
                v-for="partner in partners"
                :key="`${copy}-${partner.id}`"
                :disabled="!mdAndUp"
                location="bottom"
              >
                <template #activator="{ props: tip }">
                  <component
                    :is="partner.link ? 'a' : 'div'"
                    v-bind="tip"
                    class="partner d-flex align-center text-decoration-none"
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

                    <span v-else class="text-title-small font-weight-bold">
                      {{ partner.title }}
                    </span>
                  </component>
                </template>

                {{ partner.title }}
              </v-tooltip>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import type { Partner } from "@/config";
import { useI18n } from "vue-i18n";
import { useDisplay } from "vuetify";

defineProps<{
  partners: Partner[];
}>();

const { t } = useI18n();
const { mdAndUp } = useDisplay();
const copies = [0, 1];
</script>

<style scoped>
.partner-banner {
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}

.partner-track {
  display: flex;
  width: max-content;
  animation: partner-scroll 36s linear infinite;
}

.partner-group {
  display: flex;
  align-items: center;
  gap: 3rem;
  padding-inline-end: 3rem;
}

.partner-logo {
  display: block;
  height: 40px;
  width: auto;
  max-width: 9rem;
  object-fit: contain;
}

@media (hover: hover) and (pointer: fine) {
  .partner-banner:hover .partner-track,
  .partner-banner:focus-within .partner-track {
    animation-play-state: paused;
  }
}

@keyframes partner-scroll {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .partner-banner {
    overflow: visible;
    mask-image: none;
  }

  .partner-track {
    animation: none;
    flex-wrap: wrap;
    width: auto;
    gap: 1.5rem 3rem;
  }

  .partner-group + .partner-group {
    display: none;
  }

  .partner-group {
    flex-wrap: wrap;
    padding-inline-end: 0;
  }
}
</style>
