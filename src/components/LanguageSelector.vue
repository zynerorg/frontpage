<template>
  <v-menu location="bottom end" :offset="8">
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        :aria-label="`${t('nav.language')}: ${currentLanguage}`"
        class="text-none"
        rounded="pill"
        size="small"
        slim
        style="min-width: 0"
        :text="currentCode"
        variant="tonal"
      />
    </template>

    <v-list density="compact" max-height="320" nav>
      <v-list-item
        v-for="language in languages"
        :key="language.code"
        :active="language.code === locale"
        color="primary"
        :title="language.name"
        @click="locale = language.code"
      >
        <template #append>
          <span class="text-body-small text-medium-emphasis ms-4">
            {{ language.code.split("-")[0].toUpperCase() }}
          </span>
        </template>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup>
import { computed, onMounted, watch } from "vue";
import { useI18n } from "vue-i18n";

const { locale, availableLocales, t } = useI18n();

const STORAGE_KEY = "zyner.org.language";

const languages = computed(() =>
  availableLocales
    .map(code => ({ code, name: languageName(code) }))
    .sort((a, b) => a.name.localeCompare(b.name)),
);

const currentLanguage = computed(
  () => languages.value.find(language => language.code === locale.value)?.name
    ?? locale.value.toUpperCase(),
);

const currentCode = computed(() => locale.value.split("-")[0].toUpperCase());

onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved && availableLocales.includes(saved)) {
    locale.value = saved;
    return;
  }

  const browserLang = navigator.language.split("-")[0];

  if (availableLocales.includes(browserLang)) {
    locale.value = browserLang;
  }
});

watch(locale, (newLocale) => {
  localStorage.setItem(STORAGE_KEY, newLocale);
});

function languageName(code) {
  try {
    const name = new Intl.DisplayNames([code], { type: "language" }).of(code);

    if (!name) {
      return code.toUpperCase();
    }

    return name.charAt(0).toUpperCase() + name.slice(1);
  }
  catch {
    return code.toUpperCase();
  }
}
</script>
