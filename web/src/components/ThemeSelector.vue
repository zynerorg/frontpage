<template>
  <v-btn-toggle
    :aria-label="t('nav.theme')"
    :model-value="mode"
    mandatory
    rounded="pill"
    size="small"
    variant="tonal"
    @update:model-value="setMode"
  >
    <v-btn
      v-for="option in options"
      :key="option.value"
      :aria-label="option.label"
      :icon="option.icon"
      :title="option.label"
      :value="option.value"
    />
  </v-btn-toggle>
</template>

<script setup lang="ts">
import { mdiMonitor, mdiWeatherNight, mdiWeatherSunny } from "@mdi/js";
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useTheme } from "vuetify";

const STORAGE_KEY = "zyner.org.theme";

type ThemeMode = "dark" | "system" | "light";

const { t } = useI18n();
const theme = useTheme();

const options = computed(() => [
  { value: "dark" as const, label: t("nav.theme_dark"), icon: mdiWeatherNight },
  { value: "system" as const, label: t("nav.theme_system"), icon: mdiMonitor },
  { value: "light" as const, label: t("nav.theme_light"), icon: mdiWeatherSunny },
]);

const mode = computed<ThemeMode>(() => {
  if (theme.isSystem.value) {
    return "system";
  }

  return theme.name.value === "dark" ? "dark" : "light";
});

function setMode(value: unknown) {
  if (value !== "dark" && value !== "system" && value !== "light") {
    return;
  }

  theme.change(value);
  localStorage.setItem(STORAGE_KEY, value);
}
</script>
