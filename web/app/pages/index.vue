<script setup lang="ts">
definePageMeta({
  contained: false,
})

const localePath = useLocalePath()
const route = useRoute()
const title = computed(() => $t("pages.index.title"))
const description = computed(() => $t("pages.index.description"))

useSeoMeta({
  description,
  ogDescription: description,
  ogTitle: title,
  twitterDescription: description,
})

useHead(() => ({
  script: [
    discordPreview({
      title: title.value,
      description: description.value,
      pageUrl: `https://zyner.org${route.path}`,
      joinLabel: $t("nav.join"),
      joinUrl: `https://zyner.org${localePath("/join")}`,
      aboutLabel: $t("nav.about"),
      aboutUrl: `https://zyner.org${localePath("/statutes")}`,
    }),
  ],
}))
</script>

<template>
  <HomeHero />
  <UContainer>
    <HomeVm />
    <HomeServices />
    <HomeGoals />
    <HomePartners />
    <HomeTeam />
  </UContainer>
</template>
