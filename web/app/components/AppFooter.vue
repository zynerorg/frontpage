<template>
  <UFooter
    class="border-t border-default"
    :ui="{
      center: 'hidden',
      container: 'max-w-none flex flex-row items-center justify-between',
      left: 'order-1 mt-0 justify-start gap-x-3',
      right: 'order-2 mt-0 flex-row items-center justify-end gap-1',
    }"
  >
    <template #left>
      <NuxtLink class="hidden shrink-0 lg:block" to="/">
        <img
          alt="Zyner logo"
          class="size-10 rounded-lg"
          height="40"
          width="40"
          src="https://s3.zyner.org/brand/logo.svg"
        >
      </NuxtLink>

      <div class="flex flex-col items-start gap-1 text-start text-sm">
        <p>© {{ year }} Zyner</p>
        <p class="hidden text-muted lg:block">
          {{ t("footer.org", { number: "802551-0390" }) }}
          ·
          <NuxtLink class="text-muted hover:text-default" to="/statutes">{{ t("nav.about") }}</NuxtLink>
        </p>
      </div>
    </template>

    <template #right>
      <div class="hidden items-center gap-1 lg:flex">
        <UButton
          v-for="contact in contacts"
          :key="contact.link"
          :aria-label="contact.label"
          color="neutral"
          :icon="contact.icon"
          size="sm"
          square
          :title="contact.label"
          :to="contact.link"
          variant="ghost"
        />
      </div>

      <div class="flex items-center gap-1">
        <UButton
          v-for="social in socials"
          :key="social.link"
          :aria-label="social.label"
          color="neutral"
          :icon="social.icon"
          rel="noopener noreferrer"
          size="sm"
          square
          target="_blank"
          :title="social.label"
          :to="social.link"
          variant="ghost"
        />
      </div>
    </template>
  </UFooter>
</template>

<script setup lang="ts">
const { t } = useSiteI18n()
const year = new Date().getFullYear()

const socials = [
  { icon: "i-fa6-brands:discord", link: "https://go.zyner.org/discord", label: "Discord" },
  { icon: "i-simple-icons:fluxer", link: "https://go.zyner.org/fluxer", label: "Fluxer" },
  { icon: "i-mdi-github", link: "https://github.com/zynerorg", label: "GitHub" },
  { icon: "i-mdi-docker", link: "https://hub.docker.com/u/zyner", label: "Docker" },
  { icon: "i-mdi-instagram", link: "https://instagram.com/zynerofficial", label: "Instagram" },
]

const contacts = [
  { icon: "i-mdi-phone", link: "tel:+46108086353", label: "+46 10 808 63 53" },
  { icon: "i-mdi-email", link: "mailto:support@zyner.org", label: "support@zyner.org" },
]
</script>
