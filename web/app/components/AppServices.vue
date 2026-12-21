<template>
  <section class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <UPageHeader
        class="border-0 py-0"
        :as="{ title: 'h2' }"
        :description="t('services.intro')"
        :headline="t('services.caption')"
        :title="t('services.title')"
      />

      <div class="md:col-span-2">
        <ul class="grid gap-6 sm:grid-cols-2">
          <UPageFeature
            v-for="service in services"
            :key="service.name"
            as="li"
            target="_blank"
            :title="service.name"
            :to="service.href"
          >
            <template #leading>
              <img
                alt=""
                class="size-10 shrink-0"
                height="40"
                width="40"
                :src="service.icon"
              >
            </template>

            <template #description>
              <span class="block text-default">{{ t(service.text) }}</span>
              <span class="block">{{ service.host }}</span>
            </template>
          </UPageFeature>
        </ul>

        <UButton
          class="mt-6"
          color="primary"
          icon="i-mdi-account-key"
          :label="t('services.btn_request')"
          to="/join"
        />

        <p class="mt-2 max-w-md text-sm text-pretty text-muted">
          {{ t("services.idp") }}
          {{ t("services.price") }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useSiteI18n()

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
]
</script>
