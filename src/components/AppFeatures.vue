<template>
  <v-container class="py-12">
    <v-row>
      <v-col cols="12" md="4">
        <p class="text-label-medium text-uppercase text-medium-emphasis">
          {{ t("goals.caption") }}
        </p>

        <p class="text-headline-medium font-weight-bold mt-2">
          {{ t("goals.title") }}
        </p>
      </v-col>

      <v-col cols="12" md="8">
        <v-row>
          <v-col
            v-for="item in features"
            :key="item.title"
            cols="12"
            sm="6"
          >
            <div class="d-flex ga-4">
              <v-icon class="mt-1" color="primary" :icon="item.icon" />

              <div>
                <p class="text-title-medium font-weight-bold mb-1">
                  {{ item.title }}
                </p>

                <p class="text-body-medium text-medium-emphasis">
                  {{ item.subtitle }}
                </p>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import {
  mdiConsole,
  mdiDomain,
  mdiFileCode,
  mdiHeartPulse,
  mdiLaptop,
  mdiServer,
} from "@mdi/js";
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const features = computed(() => [
  {
    title: t("features.f1.title"),
    subtitle: t("features.f1.subtitle"),
    icon: mdiServer,
  },
  {
    title: t("features.f2.title"),
    subtitle: t("features.f2.subtitle"),
    icon: mdiDomain,
  },
  {
    title: t("features.f3.title"),
    subtitle: t("features.f3.subtitle"),
    icon: mdiFileCode,
  },
  {
    title: t("features.f4.title"),
    subtitle: t("features.f4.subtitle"),
    icon: mdiHeartPulse,
  },
  {
    title: t("features.f5.title"),
    subtitle: t("features.f5.subtitle"),
    icon: mdiLaptop,
  },
  {
    title: t("features.f6.title"),
    subtitle: t("features.f6.subtitle"),
    icon: mdiConsole,
  },
]);
</script>
