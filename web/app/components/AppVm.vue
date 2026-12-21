<template>
  <section class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <div class="min-w-0">
        <UPageHeader
          class="border-0 py-0"
          :as="{ title: 'h2' }"
          :description="t('vm.intro')"
          :headline="t('vm.caption')"
          :title="t('vm.title')"
        />

        <UButton
          class="mt-6 max-w-full whitespace-normal"
          color="primary"
          to="/join?vm=1"
        >
          {{ t("vm.btn_request") }}
        </UButton>

        <p class="mt-3 text-sm text-pretty text-toned">
          {{ t("vm.price") }}
        </p>
      </div>

      <div class="md:col-span-2">
        <ul class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <UPageCard
            v-for="item in specs"
            :key="item.label"
            as="li"
            :description="item.label"
            variant="soft"
          >
            <template #title>
              <span class="text-2xl font-bold">{{ item.value }}</span>
            </template>
          </UPageCard>
        </ul>

        <h3 class="mt-10 text-lg font-semibold text-highlighted">
          {{ t("vm.use") }}
        </h3>

        <ul class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <UPageCard
            v-for="(project, index) in examples"
            :key="project.key"
            as="li"
            :class="exampleClass(index)"
            :description="t(`vm.examples.${project.key}`)"
            target="_blank"
            :title="project.name"
            :to="project.href"
            variant="soft"
          >
            <template #leading>
              <img
                alt=""
                class="size-10 shrink-0"
                height="40"
                width="40"
                :src="project.icon"
              >
            </template>
          </UPageCard>
        </ul>

        <p v-if="expanded" class="mt-4 text-sm text-toned">
          {{ t("vm.more_examples") }}
          <ULink
            class="text-primary"
            target="_blank"
            to="https://selfh.st/apps/"
          >selfh.st</ULink>.
        </p>

        <UButton
          v-if="hiddenCount"
          class="mt-4 px-0"
          color="primary"
          variant="link"
          :label="expanded ? t('vm.show_less') : t('vm.show_all', { count: hiddenCount })"
          @click="expanded = !expanded"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useSiteI18n()
const expanded = ref(false)
const isNarrow = ref(false)

const specs = computed(() => [
  { value: t("vm.threads.value"), label: t("vm.threads.label") },
  { value: t("vm.memory.value"), label: t("vm.memory.label") },
  { value: t("vm.boot.value"), label: t("vm.boot.label") },
  { value: t("vm.data.value"), label: t("vm.data.label") },
  { value: t("vm.ipv4.value"), label: t("vm.ipv4.label") },
  { value: t("vm.ipv6.value"), label: t("vm.ipv6.label") },
  { value: t("vm.bgp.value"), label: t("vm.bgp.label") },
])

const examples = [
  { key: "immich", name: "Immich", href: "https://immich.app", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/immich.png" },
  { key: "nextcloud", name: "Nextcloud", href: "https://nextcloud.com", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/nextcloud.png" },
  { key: "vaultwarden", name: "Vaultwarden", href: "https://github.com/dani-garcia/vaultwarden", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/vaultwarden.png" },
  { key: "forgejo", name: "Forgejo", href: "https://forgejo.org", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/forgejo.png" },
  { key: "ghost", name: "Ghost", href: "https://ghost.org", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/ghost.png" },
  { key: "bookstack", name: "BookStack", href: "https://www.bookstackapp.com", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/bookstack.png" },
  { key: "vikunja", name: "Vikunja", href: "https://vikunja.io", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/vikunja.png" },
  { key: "paperless", name: "Paperless-ngx", href: "https://docs.paperless-ngx.com", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/paperless-ngx.png" },
  { key: "ntfy", name: "ntfy", href: "https://ntfy.sh", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/ntfy.png" },
  { key: "mealie", name: "Mealie", href: "https://mealie.io", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/mealie.png" },
  { key: "miniflux", name: "Miniflux", href: "https://miniflux.app", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/miniflux.png" },
  { key: "uptimekuma", name: "Uptime Kuma", href: "https://github.com/louislam/uptime-kuma", icon: "https://cdn.jsdelivr.net/gh/selfhst/icons/png/uptime-kuma.png" },
]

const limit = computed(() => isNarrow.value ? 3 : 6)
const hiddenCount = computed(() => Math.max(examples.length - limit.value, 0))

let media: MediaQueryList | undefined

function updateWidth() {
  isNarrow.value = media?.matches ?? false
}

onMounted(() => {
  media = window.matchMedia("(max-width: 639px)")
  updateWidth()
  media.addEventListener("change", updateWidth)
})

onUnmounted(() => {
  media?.removeEventListener("change", updateWidth)
})

function exampleClass(index: number) {
  if (expanded.value || index < 3) {
    return undefined
  }

  if (index < 6) {
    return "hidden sm:flex"
  }

  return "hidden"
}
</script>
