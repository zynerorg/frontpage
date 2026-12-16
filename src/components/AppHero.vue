<template>
  <v-container class="pa-md-0 bg-surface" fluid>
    <v-row align="center" no-gutters>
      <v-col cols="12" md="6">
        <v-responsive class="mx-auto py-12 py-md-16" max-width="520">
          <p class="text-headline-large text-md-h3 font-weight-bold mb-4">
            {{ $t('hero.title') }}
          </p>

          <p class="text-body-large text-medium-emphasis mb-6">
            {{ $t('hero.subtitle') }}
          </p>

          <div class="d-flex flex-column ga-3 mb-8">
            <div
              v-for="point in points"
              :key="point.text"
              class="d-flex align-center ga-3"
            >
              <v-icon color="primary" :icon="point.icon" size="small" />
              <span class="text-body-medium">{{ point.text }}</span>
            </div>
          </div>

          <div class="d-flex ga-4 align-center justify-start flex-wrap">
            <v-btn
              class="text-none"
              color="primary"
              href="https://go.zyner.org/blimedlem"
              :prepend-icon="mdiAccountPlus"
              target="_blank"
              :text="$t('hero.btn_join')"
              variant="flat"
            />

            <v-menu>
              <template #activator="{ props }">
                <v-btn
                  v-bind="props"
                  :append-icon="mdiChevronDown"
                  class="text-none"
                  :text="$t('hero.btn_community')"
                  variant="tonal"
                />
              </template>

              <v-list density="compact" nav>
                <v-list-subheader>{{ $t('hero.bridge') }}</v-list-subheader>
                <v-list-item
                  v-for="community in communities"
                  :key="community.href"
                  :href="community.href"
                  :prepend-icon="community.icon"
                  :title="community.title"
                  target="_blank"
                />
              </v-list>
            </v-menu>
          </div>
        </v-responsive>
      </v-col>

      <v-col class="hidden-sm-and-down pa-0" md="6">
        <v-responsive>
          <v-img
            :alt="$t('hero.image_alt')"
            cover
            gradient="to right, rgb(var(--v-theme-surface)) 0%, rgba(var(--v-theme-surface), 0) 34%"
            height="640"
            src="https://s3.zyner.org/frontpage/assets/hero.png"
          />
        </v-responsive>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import {
  mdiAccountMultiple,
  mdiAccountPlus,
  mdiChevronDown,
  mdiOpenSourceInitiative,
  mdiServer,
} from "@mdi/js";
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const points = computed(() => [
  { icon: mdiAccountMultiple, text: t("hero.points.community") },
  { icon: mdiServer, text: t("hero.points.infra") },
  { icon: mdiOpenSourceInitiative, text: t("hero.points.oss") },
]);

const communities = computed(() => [
  {
    title: t("hero.community.discord"),
    href: "https://go.zyner.org/discord",
    icon: "fa:fab fa-discord",
  },
  {
    title: t("hero.community.fluxer"),
    href: "https://go.zyner.org/fluxer",
    icon: "fa:fas fa-comments",
  },
]);
</script>