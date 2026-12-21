<template>
  <UFooter
    class="border-t border-default"
    :ui="{ center: 'hidden', left: 'gap-x-3' }"
  >
    <template #left>
      <NuxtLink class="shrink-0" to="/">
        <img
          alt="Zyner logo"
          class="size-10 rounded-lg"
          height="40"
          width="40"
          src="https://s3.zyner.org/brand/logo.svg"
        >
      </NuxtLink>

      <div class="flex flex-col items-center gap-1 text-center text-sm lg:items-start lg:text-start">
        <p>© {{ year }} Zyner. {{ t("footer.rights") }}</p>
        <p class="text-muted">
          {{ t("footer.org", { number: "802551-0390" }) }}
          ·
          <a
            class="text-muted hover:text-default"
            href="https://go.zyner.org/stadgar"
            rel="noopener noreferrer"
            target="_blank"
          >{{ t("nav.about") }}</a>
        </p>
      </div>
    </template>

    <template #right>
      <div class="flex flex-wrap items-center justify-center gap-1 lg:justify-end">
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

        <UButton
          v-for="contact in contacts"
          :key="contact.link"
          color="neutral"
          :icon="contact.icon"
          :label="contact.label"
          size="sm"
          :to="contact.link"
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
  { icon: "i-mdi-instagram", link: "https://instagram.com/zynerofficial", label: "Instagram" },
  { icon: "i-fa6-brands:discord", link: "https://go.zyner.org/discord", label: "Discord" },
  { icon: "i-simple-icons:fluxer", link: "https://go.zyner.org/fluxer", label: "Fluxer" },
  { icon: "i-mdi-docker", link: "https://hub.docker.com/u/zyner", label: "Docker" },
  { icon: "i-mdi-github", link: "https://github.com/zynerorg", label: "GitHub" },
]

const contacts = [
  { icon: "i-mdi-phone", link: "tel:+46108086353", label: "+46 10 808 63 53" },
  { icon: "i-mdi-email", link: "mailto:support@zyner.org", label: "support@zyner.org" },
]
</script>
