<template>
  <section class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <UPageHeader
        :description="t('timeline.intro')"
        :headline="t('timeline.caption')"
        :title="t('timeline.title')"
      />

      <div class="md:col-span-2">
        <section
          v-for="(group, index) in years"
          :key="group.year"
          :class="index > 0 ? 'mt-10' : undefined"
        >
          <h2 class="mb-4 text-2xl font-bold text-highlighted">
            {{ t("timeline.year", { year: group.year }) }}
          </h2>

          <UTimeline :items="group.items" />
        </section>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type TimelineItem = {
  id: string
  date: Date
  text: string
  icon: string
  seat?: string
}

const { locale, t } = useSiteI18n()

const items = computed<TimelineItem[]>(() => [
  {
    id: "founded",
    date: new Date(2025, 1, 8),
    text: t("timeline.event1"),
    icon: "i-mdi-flag",
    seat: "Eslöv",
  },
  {
    id: "org-application",
    date: new Date(2025, 1, 17),
    text: t("timeline.event2"),
    icon: "i-mdi-file-send-outline",
  },
  {
    id: "registered",
    date: new Date(2025, 2, 21),
    text: t("timeline.registered"),
    icon: "i-mdi-check-decagram",
  },
  {
    id: "phone",
    date: new Date(2025, 6, 1),
    text: t("timeline.event4"),
    icon: "i-mdi-phone",
  },
  {
    id: "members",
    date: new Date(2025, 9, 27),
    text: t("timeline.members"),
    icon: "i-mdi-account-plus",
  },
  {
    id: "statutes-2025-11-10",
    date: new Date(2025, 10, 10),
    text: t("timeline.statutes_extraordinary"),
    icon: "i-mdi-file-document",
    seat: "Eslöv",
  },
  {
    id: "statutes-2026-03-14",
    date: new Date(2026, 2, 14),
    text: t("timeline.statutes_annual"),
    icon: "i-mdi-file-document",
    seat: "Västerås",
  },
  {
    id: "ripe",
    date: new Date(2026, 2, 20),
    text: t("timeline.ripe"),
    icon: "i-mdi-ip-network",
  },
  {
    id: "asn",
    date: new Date(2026, 2, 27),
    text: t("timeline.asn"),
    icon: "i-mdi-lan",
  },
  {
    id: "announced",
    date: new Date(2026, 2, 28),
    text: t("timeline.announced"),
    icon: "i-mdi-broadcast",
  },
  {
    id: "glitched",
    date: new Date(2026, 5, 12),
    text: t("timeline.glitched"),
    icon: "i-mdi-minecraft",
  },
  {
    id: "statutes-2026-09-07",
    date: new Date(2026, 8, 7),
    text: t("timeline.statutes_extraordinary"),
    icon: "i-mdi-file-document",
    seat: "Lund",
  },
  {
    id: "website",
    date: new Date(2026, 11, 16),
    text: t("timeline.website"),
    icon: "i-mdi-web",
  },
])

const years = computed(() => {
  const byYear = new Map<number, TimelineItem[]>()

  for (const item of items.value) {
    const year = item.date.getFullYear()
    const list = byYear.get(year) ?? []
    list.push(item)
    byYear.set(year, list)
  }

  return [...byYear.keys()]
    .sort((a, b) => b - a)
    .map(year => ({
      year,
      items: byYear.get(year)!.toSorted((a, b) => b.date.getTime() - a.date.getTime()).map(item => ({
        date: formatDate(item.date),
        title: item.text,
        icon: item.icon,
        description: item.seat ? t("timeline.seat", { town: item.seat }) : undefined,
      })),
    }))
})

function formatDate(date: Date) {
  const day = date.getDate()
  const month = new Intl.DateTimeFormat(locale.value, { month: "long" }).format(date)

  return `${day} ${month}`
}
</script>
