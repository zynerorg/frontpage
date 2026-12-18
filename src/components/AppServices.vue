<template>
  <v-container class="py-6 py-md-12">
    <v-row>
      <v-col cols="12" md="4">
        <p class="text-label-medium text-uppercase text-medium-emphasis">
          {{ t("services.caption") }}
        </p>

        <p class="text-headline-medium font-weight-bold mt-2">
          {{ t("services.title") }}
        </p>

        <p class="services-intro text-body-medium mt-4">
          {{ t("services.intro") }}
        </p>
      </v-col>

      <v-col cols="12" md="8">
        <v-row>
          <v-col
            v-for="service in services"
            :key="service.name"
            cols="12"
            sm="6"
          >
            <a
              class="service d-flex ga-4 text-high-emphasis text-decoration-none"
              :href="service.href"
              rel="noopener noreferrer"
              target="_blank"
            >
              <v-img
                alt=""
                class="flex-grow-0 flex-shrink-0"
                height="40"
                :src="service.icon"
                width="40"
              />

              <div>
                <div class="text-title-small font-weight-bold">
                  {{ service.name }}
                </div>

                <div class="text-body-medium">
                  {{ t(service.text) }}
                </div>

                <div class="text-body-medium text-medium-emphasis">
                  {{ service.host }}
                </div>
              </div>
            </a>
          </v-col>
        </v-row>

        <v-btn
          class="text-none mt-6"
          color="primary"
          href="mailto:ops@zyner.org"
          :prepend-icon="mdiAccountKey"
          :text="t('services.btn_request')"
          variant="flat"
        />

        <div class="text-body-small text-medium-emphasis mt-2">
          {{ t("services.idp") }}
          <a class="text-primary" href="mailto:ops@zyner.org">ops@zyner.org</a>.
          {{ t("services.price") }}
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { mdiAccountKey } from "@mdi/js";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const services = [
  {
    name: "Zipline",
    text: "services.zipline",
    host: "share.zyner.org",
    href: "https://share.zyner.org",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/zipline.png",
  },
  {
    name: "Forgejo",
    text: "services.forgejo",
    host: "git.zyner.org",
    href: "https://git.zyner.org",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/forgejo.png",
  },
  {
    name: "Mailcow",
    text: "services.mailcow",
    host: "email.zyner.org",
    href: "https://email.zyner.org",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/mailcow.png",
  },
  {
    name: "Vaultwarden",
    text: "services.vaultwarden",
    host: "vault.zyner.org",
    href: "https://vault.zyner.org",
    icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/vaultwarden.png",
  },
];
</script>

<style scoped>
.services-intro {
  max-width: 24rem;
}

.service:hover .text-title-small,
.service:focus-visible .text-title-small {
  text-decoration: underline;
}
</style>
