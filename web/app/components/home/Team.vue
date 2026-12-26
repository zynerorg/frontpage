<template>
  <section
    v-if="members.length"
    class="py-16 lg:py-24"
  >
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <UPageHeader
        class="border-0 py-0"
        :as="{ title: 'h2' }"
        :description="$t('team.intro')"
        :headline="$t('team.caption')"
        :title="$t('team.title')"
      />

      <UPageGrid as="ul" class="gap-3 sm:grid-cols-1 md:col-span-2 lg:grid-cols-2 2xl:grid-cols-3">
        <UPageCard
          v-for="member in members"
          :key="member.id"
          as="li"
          itemscope
          itemtype="https://schema.org/Person"
          variant="soft"
          :ui="{ container: 'flex flex-col p-3 sm:p-3 lg:flex' }"
        >
          <div class="@container">
            <div class="flex flex-col gap-3 @min-[22rem]:flex-row @min-[22rem]:items-center">
              <div class="flex min-w-0 items-center gap-3">
                <UAvatar
                  :alt="member.avatar ? photoAlt(member) : ''"
                  class="size-10 shrink-0 rounded-lg"
                  :src="avatarSrc(member.avatar)"
                />

                <div class="min-w-0">
                  <p class="truncate font-semibold text-highlighted" itemprop="name">
                    {{ member.name }}
                  </p>
                  <p class="truncate text-sm text-muted">
                    @{{ member.id }}
                    <span v-if="primaryRole(member)" itemprop="jobTitle">
                      · {{ primaryRole(member) }}
                    </span>
                  </p>
                </div>
              </div>

              <div v-if="member.links?.length" class="flex flex-wrap gap-2 @min-[22rem]:ms-auto">
                <UButton
                  v-for="(link, index) in member.links.slice(0, 3)"
                  :key="index"
                  :aria-label="`${member.name}, ${link.type}`"
                  color="neutral"
                  :icon="linkIcon(link.type)"
                  rel="noopener noreferrer"
                  size="sm"
                  target="_blank"
                  :title="link.type"
                  :to="link.link"
                  variant="subtle"
                />
              </div>
            </div>
          </div>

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
        </UPageCard>
      </UPageGrid>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { User as Member } from "~/composables/web-config"

const { config } = await useWebConfig()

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
    return $t("team.photo_alt", { name: member.name, role })
  }

  return $t("team.photo_alt_name", { name: member.name })
}

function profileLinks(member: Member) {
  return (member.links ?? [])
    .map(link => link.link)
    .filter(link => link.startsWith("https://") || link.startsWith("http://"))
}

function linkIcon(type: string) {
  return linkIcons[type] || "i-mdi-link"
}

const people = computed(() => members.value.map((member) => {
  const role = primaryRole(member)
  const sameAs = profileLinks(member)
  const email = (member.links ?? []).find(link => link.type === "email")?.link.replace(/^mailto:/, "")

  return definePerson({
    "@id": `https://zyner.org/#person-${member.id}`,
    name: member.name,
    jobTitle: role || undefined,
    image: member.avatar || undefined,
    email: email || undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    worksFor: { "@id": "https://zyner.org/#identity" },
  })
}))

useSchemaOrg(people)
</script>
