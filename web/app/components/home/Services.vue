<template>
  <section class="py-16 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <div class="min-w-0">
        <UPageHeader
          class="border-0 py-0"
          :as="{ title: 'h2' }"
          :description="$t('services.intro')"
          :headline="$t('services.caption')"
          :title="$t('services.title')"
        />

        <UButton
          class="mt-6"
          color="primary"
          :to="localePath('/join')"
        >
          {{ $t("services.btn_request") }}
        </UButton>
      </div>

      <ul class="grid gap-4 sm:grid-cols-2 md:col-span-2">
        <UPageCard
          v-for="service in services"
          :key="service.name"
          as="li"
          target="_blank"
          :to="service.href"
          variant="soft"
        >
          <template #title>
            {{ service.name }}
            <UIcon aria-hidden="true" class="inline-block size-3 align-top text-dimmed" name="i-lucide-arrow-up-right" />
          </template>

          <template #leading>
            <UIcon class="size-10 shrink-0" :name="service.icon" />
          </template>

          <template #description>
            <span class="block text-default">{{ $t(service.text) }}</span>
            <span class="block text-muted">{{ $t("services.our_service") }}</span>
            <span class="block text-muted">{{ service.host }}</span>
          </template>
        </UPageCard>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const services = [
  {
    name: "Zipline",
    text: "services.zipline",
    host: "share.zyner.org",
    href: "https://share.zyner.org",
    icon: "i-thesvg-color:zipline",
  },
  {
    name: "Forgejo",
    text: "services.forgejo",
    host: "git.zyner.org",
    href: "https://git.zyner.org",
    icon: "i-selfhst:forgejo",
  },
  {
    name: "Mailcow",
    text: "services.mailcow",
    host: "email.zyner.org",
    href: "https://email.zyner.org",
    icon: "i-selfhst:mailcow",
  },
  {
    name: "Vaultwarden",
    text: "services.vaultwarden",
    host: "vault.zyner.org",
    href: "https://vault.zyner.org",
    icon: "i-selfhst:vaultwarden",
  },
]
</script>
