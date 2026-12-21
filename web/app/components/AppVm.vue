<template>
  <section class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <div>
        <p class="text-xs font-medium tracking-wide text-muted uppercase">
          {{ t("vm.caption") }}
        </p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-pretty text-highlighted">
          {{ t("vm.title") }}
        </h2>
        <p class="mt-4 max-w-sm text-pretty text-muted">
          {{ t("vm.intro") }}
        </p>
      </div>

      <div class="md:col-span-2">
        <dl class="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
          <div v-for="item in specs" :key="item.label">
            <dt class="text-2xl font-bold text-highlighted">
              {{ item.value }}
            </dt>
            <dd class="text-muted">
              {{ item.label }}
            </dd>
          </div>
        </dl>

        <UButton
          class="mt-6"
          color="primary"
          icon="i-mdi-email"
          :label="t('vm.btn_request')"
          to="/join?vm=1"
        />

        <p class="mt-2 max-w-md text-sm text-pretty text-muted">
          {{ t("vm.request") }}
          {{ t("vm.price") }}
        </p>

        <h3 class="mt-10 text-lg font-semibold text-highlighted">
          {{ t("vm.use") }}
        </h3>

        <ul class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li
            v-for="(project, index) in examples"
            :key="project.key"
            :class="exampleClass(index)"
          >
            <a
              class="group flex items-center gap-3 text-highlighted"
              :href="project.href"
              rel="noopener noreferrer"
              target="_blank"
            >
              <img
                alt=""
                class="size-10 shrink-0"
                height="40"
                width="40"
                :src="project.icon"
              >
              <span class="flex flex-col">
                <span class="font-semibold group-hover:underline group-focus-visible:underline">
                  {{ project.name }}
                </span>
                <span class="text-sm text-muted">
                  {{ t(`vm.examples.${project.key}`) }}
                </span>
              </span>
            </a>
          </li>
        </ul>

        <p v-if="expanded" class="mt-4 text-sm text-muted">
          {{ t("vm.more_examples") }}
          <a
            class="text-primary"
            href="https://selfh.st/apps/"
            rel="noopener noreferrer"
            target="_blank"
          >selfh.st</a>.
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
    return "hidden sm:block"
  }

  return "hidden"
}
</script>
