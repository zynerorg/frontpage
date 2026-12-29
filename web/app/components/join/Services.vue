<template>
  <div class="mt-8" role="group">
    <div class="grid gap-3 lg:grid-cols-3 lg:gap-4">
      <UCheckbox
        v-for="option in options"
        :key="option.key"
        v-model="values[option.key]"
        indicator="end"
        size="xl"
        :ui="{ root: choiceCard, base: 'outline-none!', wrapper: 'me-3' }"
        variant="card"
      >
        <template #label>
          <span class="flex items-center gap-4 lg:flex-col lg:items-start">
            <span
              class="flex size-10 shrink-0 items-center justify-center rounded-md transition-colors duration-200"
              :class="values[option.key] ? 'bg-primary text-inverted' : 'bg-elevated text-primary'"
            >
              <UIcon class="size-6" :name="option.icon" />
            </span>
            <span class="min-w-0">
              <span class="type-item block text-highlighted">{{ option.title }}</span>
              <span class="type-small block font-normal text-pretty text-toned">{{ option.help }}</span>
            </span>
          </span>
        </template>
      </UCheckbox>
    </div>

    <UFormField class="mt-8" :help="$t('join.yubikey_help')" :label="$t('join.yubikey')">
      <URadioGroup
        v-model="values.yubikeys"
        :aria-label="$t('join.yubikey')"
        indicator="end"
        :items="yubikeys"
        :orientation="anyOrientation"
        :ui="yubikeyUi"
        variant="card"
      />
    </UFormField>
  </div>
</template>

<script setup lang="ts">
import { anyOrientation, choiceCard, choiceUi } from "./types"
import type { ChoiceOption, JoinValues, ServiceOption, YubiKeyCount } from "./types"

defineProps<{
  options: ServiceOption[]
  values: JoinValues
  yubikeys: ChoiceOption<YubiKeyCount>[]
}>()

const yubikeyUi = {
  ...choiceUi,
  fieldset: "grid gap-3 sm:grid-cols-3 lg:gap-4",
}
</script>
