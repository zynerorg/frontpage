<template>
  <v-container class="py-6 py-md-12">
    <v-row>
      <v-col cols="12" md="4">
        <p class="text-label-medium text-uppercase text-medium-emphasis">
          {{ t("timeline.caption") }}
        </p>

        <p class="text-headline-medium font-weight-bold mt-2">
          {{ t("timeline.title") }}
        </p>

        <p class="text-body-medium text-medium-emphasis mt-4">
          {{ t("timeline.intro") }}
        </p>
      </v-col>

      <v-col cols="12" md="8">
        <div
          v-for="(group, index) in years"
          :key="group.year"
          :class="index > 0 ? 'mt-10' : undefined"
        >
          <div class="text-title-large font-weight-bold mb-4">
            {{ t("timeline.year", { year: group.year }) }}
          </div>

          <v-row
            v-for="item in group.items"
            :key="item.id"
            class="mb-3"
            no-gutters
          >
            <v-col
              class="text-body-medium text-medium-emphasis"
              cols="12"
              sm="4"
            >
              {{ date.format(item.date, "normalDate") }}
            </v-col>

            <v-col class="text-body-large" cols="12" sm="8">
              {{ item.text }}
              <span v-if="item.seat" class="text-medium-emphasis">
                {{ t("timeline.seat", { town: item.seat }) }}
              </span>
            </v-col>
          </v-row>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useDate } from "vuetify";

const date = useDate();
const { t } = useI18n();

type TimelineItem = {
  id: string;
  date: Date;
  text: string;
  seat?: string;
};

const items = computed(() => [
  {
    id: "founded",
    date: new Date(2025, 1, 8),
    text: t("timeline.event1"),
    seat: "Eslöv",
  },
  {
    id: "org-application",
    date: new Date(2025, 1, 17),
    text: t("timeline.event2"),
  },
  {
    id: "registered",
    date: new Date(2025, 2, 21),
    text: t("timeline.registered"),
  },
  {
    id: "phone",
    date: new Date(2025, 6, 1),
    text: t("timeline.event4"),
  },
  {
    id: "members",
    date: new Date(2025, 9, 27),
    text: t("timeline.members"),
  },
  {
    id: "statutes-2025-11-10",
    date: new Date(2025, 10, 10),
    text: t("timeline.statutes_extraordinary"),
    seat: "Eslöv",
  },
  {
    id: "statutes-2026-03-14",
    date: new Date(2026, 2, 14),
    text: t("timeline.statutes_annual"),
    seat: "Västerås",
  },
  {
    id: "ripe",
    date: new Date(2026, 2, 20),
    text: t("timeline.ripe"),
  },
  {
    id: "asn",
    date: new Date(2026, 2, 27),
    text: t("timeline.asn"),
  },
  {
    id: "announced",
    date: new Date(2026, 2, 28),
    text: t("timeline.announced"),
  },
  {
    id: "glitched",
    date: new Date(2026, 5, 12),
    text: t("timeline.glitched"),
  },
  {
    id: "statutes-2026-09-07",
    date: new Date(2026, 8, 7),
    text: t("timeline.statutes_extraordinary"),
    seat: "Lund",
  },
  {
    id: "website",
    date: new Date(2026, 11, 16),
    text: t("timeline.website"),
  },
] satisfies TimelineItem[]);

const years = computed(() => {
  const byYear = new Map<number, TimelineItem[]>();

  for (const item of items.value) {
    const year = item.date.getFullYear();
    const list = byYear.get(year) ?? [];
    list.push(item);
    byYear.set(year, list);
  }

  return [...byYear.keys()]
    .sort((a, b) => b - a)
    .map((year) => ({
      year,
      items: byYear.get(year)!.toSorted((a, b) => b.date.getTime() - a.date.getTime()),
    }));
});
</script>
