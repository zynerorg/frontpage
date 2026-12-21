<template>
  <section
    v-if="members.length"
    class="mx-auto w-full max-w-(--ui-container) px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
  >
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <div>
        <p class="text-xs font-medium tracking-wide text-muted uppercase">
          {{ t("team.caption") }}
        </p>
        <h2 class="mt-2 text-3xl font-bold tracking-tight text-pretty text-highlighted">
          {{ t("team.title") }}
        </h2>
        <p class="mt-4 max-w-sm text-pretty text-muted">
          {{ t("team.intro") }}
        </p>
      </div>

      <ul class="grid gap-6 sm:grid-cols-2 md:col-span-2 md:grid-cols-3">
        <li
          v-for="member in members"
          :key="member.id"
          class="flex items-start gap-3"
          itemscope
          itemtype="https://schema.org/Person"
        >
          <img
            :alt="member.avatar ? photoAlt(member) : ''"
            class="size-16 shrink-0 rounded-full object-cover"
            height="64"
            width="64"
            :src="avatarSrc(member.avatar)"
          >

          <div>
            <p class="font-semibold text-highlighted" itemprop="name">
              {{ member.name }}
            </p>
            <p class="text-sm text-muted">
              @{{ member.id }}
            </p>
            <p
              v-if="primaryRole(member)"
              class="text-sm text-muted"
              itemprop="jobTitle"
            >
              {{ primaryRole(member) }}
            </p>

            <meta
              v-if="member.avatar"
              :content="member.avatar"
              itemprop="image"
            >
            <meta
              v-for="link in profileLinks(member)"
              :key="link"
              :content="link"
              itemprop="sameAs"
            >

            <div v-if="member.links?.length" class="mt-1 flex gap-1">
              <UButton
                v-for="(link, index) in member.links.slice(0, 3)"
                :key="index"
                :aria-label="`${member.name}, ${link.type}`"
                color="neutral"
                :icon="linkIcon(link.type)"
                rel="noopener noreferrer"
                size="xs"
                square
                target="_blank"
                :title="link.type"
                :to="link.link"
                variant="ghost"
              />
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { User as Member } from "~/composables/web-config"

const { t } = useSiteI18n()
const { config } = useWebConfig()

const members = computed(() => config.value.users)
const roles = computed(() => config.value.roles)

const linkIcons: Record<string, string> = {
  email: "i-mdi-email",
  linkedin: "i-mdi-linkedin",
  pgp: "i-mdi-key",
}

function avatarSrc(avatar: string | null) {
  return avatar || "https://s3.zyner.org/frontpage/assets/noavatar.png"
}

function primaryRole(member: Member) {
  const roleId = member.teams.flatMap(team => team.roles ?? [])[0]

  if (!roleId) {
    return ""
  }

  return roles.value.find(role => role.id === roleId)?.name ?? ""
}

function photoAlt(member: Member) {
  const role = primaryRole(member)

  if (role) {
    return t("team.photo_alt", { name: member.name, role })
  }

  return t("team.photo_alt_name", { name: member.name })
}

function profileLinks(member: Member) {
  return (member.links ?? [])
    .map(link => link.link)
    .filter(link => link.startsWith("https://") || link.startsWith("http://"))
}

function linkIcon(type: string) {
  return linkIcons[type] || "i-mdi-link"
}
</script>
