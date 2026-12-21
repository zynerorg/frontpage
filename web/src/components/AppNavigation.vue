<template>
  <v-navigation-drawer v-model="drawer" temporary>
    <v-list nav>
      <v-list-item
        v-for="(item, i) in items"
        :key="i"
        :href="item.href"
        link
        :prepend-icon="item.icon"
        :rel="item.external ? 'noopener noreferrer' : undefined"
        :target="item.external ? '_blank' : undefined"
        :title="item.title"
        :to="item.to"
      />
    </v-list>
  </v-navigation-drawer>

  <v-app-bar absolute class="pe-4 px-md-4">
    <v-app-bar-nav-icon
      v-if="$vuetify.display.smAndDown"
      @click="drawer = !drawer"
    />

    <router-link class="d-flex align-center flex-shrink-0 me-sm-8 text-decoration-none" to="/">
      <v-img
        alt="Zyner logo"
        height="40"
        rounded="lg"
        src="https://s3.zyner.org/brand/logo.svg"
        width="40"
      />
    </router-link>

    <template v-if="$vuetify.display.mdAndUp">
      <v-btn
        v-for="(item, i) in items"
        :key="i"
        class="me-2 text-none"
        :href="item.href"
        :prepend-icon="item.icon"
        :rel="item.external ? 'noopener noreferrer' : undefined"
        :target="item.external ? '_blank' : undefined"
        :text="item.title"
        :to="item.to"
      />
    </template>

    <v-spacer />

    <div class="d-flex align-center ga-3">
      <LanguageSelector />
      <ThemeSelector />
    </div>
  </v-app-bar>
</template>

<script setup lang="ts">
import {
  mdiAccountPlus,
  mdiFileDocument,
  mdiFormatListText,
  mdiHome,
} from "@mdi/js";
import { computed, shallowRef } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const drawer = shallowRef(false);

const items = computed(() => [
  { to: "/", title: t("nav.home"), icon: mdiHome },
  { to: "/timeline", title: t("nav.timeline"), icon: mdiFormatListText },
  {
    href: "https://go.zyner.org/stadgar",
    title: t("nav.about"),
    icon: mdiFileDocument,
    external: true,
  },
  { to: "/join", title: t("nav.join"), icon: mdiAccountPlus },
  // { to: "/about", title: "Om oss", icon: mdiInformation },
]);
</script>
