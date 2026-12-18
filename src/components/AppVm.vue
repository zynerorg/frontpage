<template>
  <v-container class="py-6 py-md-12">
    <v-row>
      <v-col cols="12" md="4">
        <p class="text-label-medium text-uppercase text-medium-emphasis">
          {{ t("vm.caption") }}
        </p>

        <p class="text-headline-medium font-weight-bold mt-2">
          {{ t("vm.title") }}
        </p>

        <p class="vm-intro text-body-medium mt-4">
          {{ t("vm.intro") }}
        </p>
      </v-col>

      <v-col cols="12" md="8">
        <v-row>
          <v-col
            v-for="item in specs"
            :key="item.label"
            cols="6"
            sm="3"
          >
            <div class="text-headline-small font-weight-bold">
              {{ item.value }}
            </div>

            <div class="text-body-medium text-medium-emphasis">
              {{ item.label }}
            </div>
          </v-col>
        </v-row>

        <v-btn
          class="text-none mt-6"
          color="primary"
          href="mailto:ops@zyner.org"
          :prepend-icon="mdiEmail"
          :text="t('vm.btn_request')"
          variant="flat"
        />

        <div class="text-body-small text-medium-emphasis mt-2">
          {{ t("vm.request") }}
          <a class="text-primary" href="mailto:ops@zyner.org">ops@zyner.org</a>.
          {{ t("vm.price") }}
        </div>

        <p class="text-title-medium font-weight-bold mt-10">
          {{ t("vm.use") }}
        </p>

        <v-row class="mt-4">
          <v-col
            v-for="project in visibleExamples"
            :key="project.name"
            cols="12"
            md="4"
            sm="6"
          >
            <a
              class="project d-flex align-center ga-3 text-high-emphasis text-decoration-none"
              :href="project.href"
              rel="noopener noreferrer"
              target="_blank"
            >
              <v-img
                alt=""
                class="flex-grow-0 flex-shrink-0"
                height="40"
                :src="project.icon"
                width="40"
              />

              <span class="d-flex flex-column">
                <span class="project-name text-title-small font-weight-bold">
                  {{ project.name }}
                </span>
                <span class="text-body-small text-medium-emphasis">
                  {{ t(`vm.examples.${project.key}`) }}
                </span>
              </span>
            </a>
          </v-col>
        </v-row>

        <div v-if="expanded" class="text-body-small text-medium-emphasis mt-4">
          {{ t("vm.more_examples") }}
          <a
            class="text-primary"
            href="https://selfh.st/apps/"
            rel="noopener noreferrer"
            target="_blank"
          >selfh.st</a>.
        </div>

        <v-btn
          v-if="hiddenCount"
          class="text-none px-0 mt-4"
          variant="text"
          @click="expanded = !expanded"
        >
          {{
            expanded
              ? t("vm.show_less")
              : t("vm.show_all", { count: hiddenCount })
          }}
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { mdiEmail } from "@mdi/js";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useDisplay } from "vuetify";

const { t } = useI18n();
const { xs } = useDisplay();
const expanded = ref(false);
const limit = computed(() => (xs.value ? 3 : 6));
const visibleExamples = computed(() =>
  expanded.value ? examples : examples.slice(0, limit.value),
);
const hiddenCount = computed(() => Math.max(examples.length - limit.value, 0));

const specs = computed(() => [
  { value: t("vm.threads.value"), label: t("vm.threads.label") },
  { value: t("vm.memory.value"), label: t("vm.memory.label") },
  { value: t("vm.boot.value"), label: t("vm.boot.label") },
  { value: t("vm.data.value"), label: t("vm.data.label") },
  { value: t("vm.ipv4.value"), label: t("vm.ipv4.label") },
  { value: t("vm.ipv6.value"), label: t("vm.ipv6.label") },
  { value: t("vm.bgp.value"), label: t("vm.bgp.label") },
]);

const examples = [
  {
    key: "immich",
    name: "Immich",
    href: "https://immich.app",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/immich.png",
  },
  {
    key: "nextcloud",
    name: "Nextcloud",
    href: "https://nextcloud.com",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/nextcloud.png",
  },
  {
    key: "vaultwarden",
    name: "Vaultwarden",
    href: "https://github.com/dani-garcia/vaultwarden",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/vaultwarden.png",
  },
  {
    key: "forgejo",
    name: "Forgejo",
    href: "https://forgejo.org",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/forgejo.png",
  },
  {
    key: "ghost",
    name: "Ghost",
    href: "https://ghost.org",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/ghost.png",
  },
  {
    key: "bookstack",
    name: "BookStack",
    href: "https://www.bookstackapp.com",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/bookstack.png",
  },
  {
    key: "vikunja",
    name: "Vikunja",
    href: "https://vikunja.io",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/vikunja.png",
  },
  {
    key: "paperless",
    name: "Paperless-ngx",
    href: "https://docs.paperless-ngx.com",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/paperless-ngx.png",
  },
  {
    key: "ntfy",
    name: "ntfy",
    href: "https://ntfy.sh",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/ntfy.png",
  },
  {
    key: "mealie",
    name: "Mealie",
    href: "https://mealie.io",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/mealie.png",
  },
  {
    key: "miniflux",
    name: "Miniflux",
    href: "https://miniflux.app",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/miniflux.png",
  },
  {
    key: "uptimekuma",
    name: "Uptime Kuma",
    href: "https://github.com/louislam/uptime-kuma",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/uptime-kuma.png",
  },
];
</script>

<style scoped>
.vm-intro {
  max-width: 24rem;
}

.project:hover .project-name,
.project:focus-visible .project-name {
  text-decoration: underline;
}
</style>
