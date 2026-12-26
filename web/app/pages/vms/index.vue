<template>
  <UPage>
    <UPageHeader
      :description="$t('vms.intro')"
      :title="$t('pages.vms.title')"
    />

    <UPageBody>
      <ul class="grid gap-4 lg:grid-cols-2">
        <UPageCard
          v-for="vm in vms"
          :key="vm.id"
          as="li"
          class="cursor-pointer ring-1 ring-primary/30 transition-colors hover:bg-elevated hover:ring-primary/60"
          :ui="{
            container: 'gap-y-3 p-4 sm:p-4',
            wrapper: 'w-full items-stretch',
            title: 'flex w-full items-center justify-between gap-2',
            description: 'mt-3 w-full',
            footer: 'relative z-10 w-full pt-3',
          }"
          variant="soft"
        >
          <NuxtLinkLocale
            class="absolute inset-0 z-0 rounded-lg"
            :aria-label="$t('vms.open', { name: vm.name })"
            :to="`/vms/${vm.id}`"
          />

          <template #title>
            <span class="flex items-center gap-2">
              <span>{{ vm.name }}</span>
              <UBadge
                :color="vm.status === 'running' ? 'success' : 'neutral'"
                size="sm"
                variant="subtle"
              >
                {{ $t(vm.status === "running" ? "vms.running" : "vms.stopped") }}
              </UBadge>
            </span>
            <UIcon
              class="size-5 shrink-0 text-primary"
              name="i-mdi-chevron-right"
            />
          </template>

          <template #description>
            <dl class="space-y-1 text-sm">
              <div class="flex items-baseline justify-between gap-3">
                <dt class="text-muted">IPv4</dt>
                <dd class="font-mono">{{ vm.ipv4 }}</dd>
              </div>
              <div class="flex items-baseline justify-between gap-3">
                <dt class="text-muted">IPv6</dt>
                <dd class="text-end font-mono">{{ vm.ipv6 }}</dd>
              </div>
              <div
                v-for="disk in vm.disks"
                :key="disk.labelKey"
                class="flex items-baseline justify-between gap-3"
              >
                <dt class="text-muted">{{ $t(disk.labelKey) }}</dt>
                <dd>{{ $t("vms.disk_value", { count: disk.gb }) }}</dd>
              </div>
              <div v-if="vm.iso" class="flex items-baseline justify-between gap-3">
                <dt class="text-muted">{{ $t("vms.iso") }}</dt>
                <dd>{{ isoLabel(vm.iso) }}</dd>
              </div>
            </dl>

            <div class="mt-3 space-y-2">
              <div>
                <div class="mb-1 flex justify-between gap-3 text-xs text-muted">
                  <span>{{ $t("vms.cpu") }}</span>
                  <span>{{ $t("vms.cpu_value", { count: vm.cpu }) }} · {{ cpuPercent(vm) }}%</span>
                </div>
                <UProgress
                  color="primary"
                  :max="100"
                  :model-value="cpuPercent(vm)"
                  size="sm"
                />
              </div>
              <div>
                <div class="mb-1 flex justify-between gap-3 text-xs text-muted">
                  <span>{{ $t("vms.memory") }}</span>
                  <span>{{ memoryUsed(vm) }} / {{ vm.memoryGb }} GB</span>
                </div>
                <UProgress
                  color="neutral"
                  :max="vm.memoryGb"
                  :model-value="memoryUsed(vm)"
                  size="sm"
                />
              </div>
            </div>
          </template>

          <template #footer>
            <div class="grid grid-cols-3 gap-2">
              <UButton
                v-if="vm.status === 'stopped'"
                class="col-span-2 justify-center"
                color="primary"
                icon="i-mdi-play"
                :label="$t('vms.start')"
                variant="soft"
                @click="start(vm.id)"
              />
              <template v-else>
                <UButton
                  class="justify-center"
                  color="error"
                  icon="i-mdi-stop"
                  :label="$t('vms.stop')"
                  variant="soft"
                  @click="stop(vm.id)"
                />
                <UButton
                  class="justify-center"
                  color="warning"
                  icon="i-mdi-restart"
                  :label="$t('vms.restart')"
                  :loading="restartingId === vm.id"
                  variant="soft"
                  @click="onRestart(vm.id)"
                />
              </template>
              <UButton
                class="justify-center"
                color="info"
                icon="i-mdi-console"
                :label="$t('vms.console')"
                :to="localePath(`/vms/${vm.id}`)"
                variant="soft"
              />
            </div>
          </template>
        </UPageCard>
      </ul>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { VirtualMachine } from "~/composables/vms"

definePageMeta({
  sitemap: false,
})

const localePath = useLocalePath()
const route = useRoute()
const { vms, start, stop, restart } = useVms()
const restartingId = ref<string | null>(null)
let restartTimer: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => {
  if (restartTimer) {
    clearTimeout(restartTimer)
  }
})

function cpuPercent(vm: VirtualMachine) {
  return vm.status === "running" ? vm.cpuPercent : 0
}

function memoryUsed(vm: VirtualMachine) {
  return vm.status === "running" ? vm.memoryUsedGb : 0
}

function isoLabel(iso: string) {
  return vmIsos.find(item => item.value === iso)?.label ?? iso
}

function onRestart(id: string) {
  if (restartingId.value) {
    return
  }

  restartingId.value = id
  restart(id)
  restartTimer = setTimeout(() => {
    restartingId.value = null
  }, 700)
}
const title = computed(() => $t("pages.vms.title"))
const description = computed(() => $t("pages.vms.description"))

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
