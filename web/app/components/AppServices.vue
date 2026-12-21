<template>
  <section class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <div>
        <p class="text-xs font-medium tracking-wide text-muted uppercase">
          {{ t("services.caption") }}
        </p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-pretty text-highlighted">
          {{ t("services.title") }}
        </h2>
        <p class="mt-4 max-w-sm text-pretty text-muted">
          {{ t("services.intro") }}
        </p>
      </div>

      <div class="md:col-span-2">
        <ul class="grid gap-6 sm:grid-cols-2">
          <li v-for="service in services" :key="service.name">
            <a
              class="group flex gap-4 text-highlighted"
              :href="service.href"
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                alt=""
                class="size-10 shrink-0"
                height="40"
                width="40"
                :src="service.icon"
              >
              <span class="flex flex-col">
                <span class="font-semibold group-hover:underline group-focus-visible:underline">
                  {{ service.name }}
                </span>
                <span>
                  {{ t(service.text) }}
                </span>
                <span class="text-muted">
                  {{ service.host }}
                </span>
              </span>
            </a>
          </li>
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
