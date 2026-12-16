<template>
  <v-container v-if="partners.length" class="py-6 py-md-12">
    <v-row>
      <v-col cols="12" md="4">
        <p class="text-label-medium text-uppercase text-medium-emphasis">
          {{ t("partners.caption") }}
        </p>

        <p class="text-headline-medium font-weight-bold mt-2">
          {{ t("partners.title") }}
        </p>
      </v-col>

      <v-col cols="12" md="8">
        <v-row>
          <v-col
            v-for="partner in visiblePartners"
            :key="partner.id"
            cols="12"
            md="4"
            sm="6"
          >
            <component
              :is="partner.link ? 'a' : 'div'"
              class="partner d-flex align-center ga-3 text-high-emphasis text-decoration-none"
              :href="partner.link || undefined"
              :rel="partner.link ? 'noopener noreferrer' : undefined"
              :target="partner.link ? '_blank' : undefined"
            >
              <v-img
                v-if="partner.icon"
                alt=""
                class="flex-grow-0 flex-shrink-0"
                height="40"
                :src="partner.icon"
                width="40"
              />

              <span class="text-title-small font-weight-bold">
                {{ partner.title }}
              </span>
            </component>
          </v-col>
        </v-row>

        <v-btn
          v-if="hiddenCount"
          class="text-none px-0 mt-4"
          variant="text"
          @click="expanded = !expanded"
        >
          {{
            expanded
              ? t("partners.show_less")
              : t("partners.show_all", { count: hiddenCount })
          }}
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import type { Partner } from "@/config";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useDisplay } from "vuetify";

const props = defineProps<{
  partners: Partner[];
}>();

const { t } = useI18n();
const { xs } = useDisplay();
const expanded = ref(false);
const limit = computed(() => (xs.value ? 4 : 9));

const visiblePartners = computed(() =>
  expanded.value ? props.partners : props.partners.slice(0, limit.value),
);

const hiddenCount = computed(() =>
  Math.max(props.partners.length - limit.value, 0),
);
</script>

<style scoped>
.partner:hover span,
.partner:focus-visible span {
  text-decoration: underline;
}
</style>
