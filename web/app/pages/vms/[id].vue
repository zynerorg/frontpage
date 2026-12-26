<template>
  <UPage>
    <UPageHeader
      v-if="vm"
      :ui="{
        container: 'grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto]',
        wrapper: 'contents!',
        title: 'self-center lg:col-start-1 lg:row-start-1',
        description: 'mt-0! lg:col-start-1 lg:row-start-2',
        links: 'hidden gap-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:items-center lg:self-center',
      }"
    >
      <template #headline>
        <UButton
          class="-ms-2.5 text-muted"
          color="neutral"
          icon="i-mdi-arrow-left"
          :label="$t('vms.back')"
          size="sm"
          :to="localePath('/vms')"
          variant="link"
        />
      </template>

      <template #title>
        <span class="inline-flex flex-wrap items-center gap-3">
          <span>{{ vm.name }}</span>
          <UBadge
            class="font-medium"
            :color="vm.status === 'running' ? 'success' : 'neutral'"
            variant="subtle"
          >
            {{ $t(vm.status === "running" ? "vms.running" : "vms.stopped") }}
          </UBadge>
        </span>
      </template>

      <template #description>
        <span>{{ $t("vms.summary") }}</span>
      </template>

      <template #links>
        <UButton
          v-if="vm.status === 'stopped'"
          color="primary"
          icon="i-mdi-play"
          :label="$t('vms.start')"
          variant="soft"
          @click="start(vm.id)"
        />
        <template v-else>
          <UButton
            color="error"
            icon="i-mdi-stop"
            :label="$t('vms.stop')"
            variant="soft"
            @click="stop(vm.id)"
          />
          <UButton
            color="warning"
            icon="i-mdi-restart"
            :label="$t('vms.restart')"
            :loading="restarting"
            variant="soft"
            @click="onRestart"
          />
        </template>
      </template>
    </UPageHeader>

    <UPageBody v-if="vm" class="max-lg:mt-4 max-lg:space-y-4">
      <div class="flex flex-wrap gap-2 lg:hidden">
        <UButton
          v-if="vm.status === 'stopped'"
          color="primary"
          icon="i-mdi-play"
          :label="$t('vms.start')"
          variant="soft"
          @click="start(vm.id)"
        />
        <template v-else>
          <UButton
            color="error"
            icon="i-mdi-stop"
            :label="$t('vms.stop')"
            variant="soft"
            @click="stop(vm.id)"
          />
          <UButton
            color="warning"
            icon="i-mdi-restart"
            :label="$t('vms.restart')"
            :loading="restarting"
            variant="soft"
            @click="onRestart"
          />
        </template>
      </div>

      <div class="grid items-start gap-4 lg:grid-cols-2">
          <UPageCard
            :title="$t('vms.details')"
            variant="soft"
            :ui="{
              container: 'gap-y-3 p-4 sm:p-4',
              wrapper: 'w-full items-stretch',
              title: 'text-base',
              body: 'w-full space-y-5',
            }"
          >
            <section class="space-y-2">
              <p class="text-xs font-medium text-muted">{{ $t("vms.usage") }}</p>
              <div class="grid grid-cols-2 gap-2">
                <div class="rounded-md bg-default px-3 py-2 ring ring-default">
                  <div class="mb-2 flex items-baseline justify-between gap-2 text-sm">
                    <span class="text-muted">{{ $t("vms.cpu") }}</span>
                    <span>{{ cpuPercent }}%</span>
                  </div>
                  <UProgress
                    color="primary"
                    :max="100"
                    :model-value="cpuPercent"
                    size="sm"
                  />
                  <p class="mt-2 text-xs text-muted">{{ $t("vms.cpu_value", { count: vm.cpu }) }}</p>
                </div>
                <div class="rounded-md bg-default px-3 py-2 ring ring-default">
                  <div class="mb-2 flex items-baseline justify-between gap-2 text-sm">
                    <span class="text-muted">{{ $t("vms.memory") }}</span>
                    <span>{{ memoryPercent }}%</span>
                  </div>
                  <UProgress
                    color="neutral"
                    :max="100"
                    :model-value="memoryPercent"
                    size="sm"
                  />
                  <p class="mt-2 text-xs text-muted">{{ memoryUsed }} / {{ vm.memoryGb }} GB</p>
                </div>
              </div>
            </section>

            <section class="space-y-2">
              <p class="text-xs font-medium text-muted">{{ $t("vms.network") }}</p>
              <dl class="space-y-2 text-sm">
                <div class="flex items-center justify-between gap-3 rounded-md bg-default px-3 py-2 ring ring-default">
                  <dt class="text-muted">IPv4</dt>
                  <dd class="font-mono">{{ vm.ipv4 }}</dd>
                </div>
                <div class="flex items-center justify-between gap-3 rounded-md bg-default px-3 py-2 ring ring-default">
                  <dt class="text-muted">IPv6</dt>
                  <dd class="text-end font-mono">{{ vm.ipv6 }}</dd>
                </div>
              </dl>
            </section>

            <section class="space-y-2">
              <p class="text-xs font-medium text-muted">{{ $t("vms.storage") }}</p>
              <dl class="space-y-2 text-sm">
                <div
                  v-for="disk in vm.disks"
                  :key="disk.labelKey"
                  class="flex items-center justify-between gap-3 rounded-md bg-default px-3 py-2 ring ring-default"
                >
                  <dt class="text-muted">{{ $t(disk.labelKey) }}</dt>
                  <dd>{{ $t("vms.disk_value", { count: disk.gb }) }}</dd>
                </div>
              </dl>
              <div class="flex items-end gap-2">
                <UFormField class="min-w-0 flex-1" :label="$t('vms.iso')">
                  <USelect
                    class="w-full"
                    :items="isoItems"
                    :model-value="vm.iso ?? 'none'"
                    @update:model-value="onIso"
                  />
                </UFormField>
                <UButton
                  color="warning"
                  :disabled="!vm.iso"
                  icon="i-mdi-eject"
                  :label="$t('vms.eject')"
                  variant="soft"
                  @click="ejectIso(vm.id)"
                />
              </div>
            </section>

          </UPageCard>

          <UPageCard
            :title="$t('vms.console')"
            variant="soft"
            :ui="{
              container: 'gap-y-3 p-4 sm:p-4',
              wrapper: 'w-full items-stretch',
              title: 'text-base',
            }"
          >
            <UEmpty
              class="aspect-video w-full overflow-hidden"
              :description="consoleText"
              icon="i-mdi-console"
              variant="outline"
              :ui="{ body: 'w-full max-w-none' }"
            >
              <template v-if="vm.status === 'running'" #body>
                <div class="flex w-full flex-col gap-2">
                  <USkeleton class="h-3 w-3/5" />
                  <USkeleton class="h-3 w-full" />
                  <USkeleton class="h-3 w-4/5" />
                  <USkeleton class="h-3 w-2/5" />
                </div>
              </template>
            </UEmpty>
          </UPageCard>
      </div>
    </UPageBody>

    <UPageBody v-else class="space-y-4">
      <p>{{ $t("vms.missing") }}</p>
      <UButton
        icon="i-mdi-arrow-left"
        :label="$t('vms.back')"
        :to="localePath('/vms')"
        variant="outline"
      />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({
  sitemap: false,
})

const localePath = useLocalePath()
const route = useRoute()
const { find, start, stop, restart, mountIso, ejectIso } = useVms()
const vm = computed(() => find(String(route.params.id)))
const restarting = ref(false)
const title = computed(() => vm.value?.name ?? $t("pages.vms-id.title"))
const description = computed(() => $t("pages.vms-id.description"))
const cpuPercent = computed(() => vm.value?.status === "running" ? vm.value.cpuPercent : 0)
const memoryUsed = computed(() => vm.value?.status === "running" ? vm.value.memoryUsedGb : 0)
const memoryPercent = computed(() => {
  if (!vm.value?.memoryGb) {
    return 0
  }

  return Math.round((memoryUsed.value / vm.value.memoryGb) * 100)
})
const consoleText = computed(() => vm.value?.status === "running"
  ? $t("vms.console_placeholder")
  : $t("vms.console_stopped"))
const isoItems = computed(() => [
  { label: $t("vms.iso_none"), value: "none" },
  ...vmIsos,
])
let restartTimer: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => {
  if (restartTimer) {
    clearTimeout(restartTimer)
  }
})

function onRestart() {
  if (!vm.value || vm.value.status !== "running" || restarting.value) {
    return
  }

  restarting.value = true
  restart(vm.value.id)
  restartTimer = setTimeout(() => {
    restarting.value = false
  }, 700)
}

function onIso(value: string) {
  if (!vm.value) {
    return
  }

  if (!value || value === "none") {
    ejectIso(vm.value.id)
    return
  }

  mountIso(vm.value.id, value)
}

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
