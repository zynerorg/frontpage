<script setup lang="ts">
const route = useRoute()
const contained = computed(() => route.meta.contained !== false)
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader />
    <UMain class="min-h-0! flex-1">
      <UContainer v-if="contained" class="py-16 lg:py-24">
        <slot />
      </UContainer>
      <slot v-else />
    </UMain>
    <AppFooter />
  </div>
</template>
