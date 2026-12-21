<template>
  <v-container v-if="members.length" class="py-6 py-md-12">
    <v-row>
      <v-col cols="12" md="4">
        <p class="text-label-medium text-uppercase text-medium-emphasis">
          {{ t("team.caption") }}
        </p>

        <p class="text-headline-medium font-weight-bold mt-2">
          {{ t("team.title") }}
        </p>

        <p class="section-intro text-body-medium mt-4">
          {{ t("team.intro") }}
        </p>
      </v-col>

      <v-col cols="12" md="8">
        <v-row>
          <v-col
            v-for="member in members"
            :key="member.id"
            cols="12"
            md="4"
            sm="6"
          >
            <div
              class="d-flex align-start ga-3"
              itemscope
              itemtype="https://schema.org/Person"
            >
              <v-avatar class="flex-shrink-0" size="64">
                <v-img
                  :alt="member.avatar ? photoAlt(member) : ''"
                  cover
                  eager
                  :src="getAvatarSrc(member.avatar)"
                />
              </v-avatar>

              <div>
                <p class="text-title-small font-weight-bold" itemprop="name">
                  {{ member.name }}
                </p>

                <p class="text-body-small text-medium-emphasis">
                  @{{ member.id }}
                </p>

                <p
                  v-if="getPrimaryRole(member)"
                  class="text-body-small text-medium-emphasis"
                  itemprop="jobTitle"
                >
                  {{ getPrimaryRole(member) }}
                </p>

                <meta
                  v-if="member.avatar"
                  :content="member.avatar"
                  itemprop="image"
                />

                <meta
                  v-for="link in profileLinks(member)"
                  :key="link"
                  :content="link"
                  itemprop="sameAs"
                />

                <div
                  v-if="member.links?.length"
                  class="d-flex ga-1 mt-1"
                >
                  <v-btn
                    v-for="(link, index) in member.links.slice(0, 3)"
                    :key="index"
                    :aria-label="`${member.name}, ${link.type}`"
                    color="text"
                    :href="link.link"
                    :icon="getLinkIcon(link.type)"
                    rel="noopener noreferrer"
                    size="x-small"
                    target="_blank"
                    :title="link.type"
                    variant="text"
                  />
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import type { Role, User } from "@/config";
import { mdiEmail, mdiKey, mdiLink, mdiLinkedin } from "@mdi/js";
import { useI18n } from "vue-i18n";

const linkIcons: Record<string, string> = {
  email: mdiEmail,
  linkedin: mdiLinkedin,
  pgp: mdiKey,
};

const props = defineProps<{
  roles: Role[];
  members: User[];
}>();

const { t } = useI18n();

function getAvatarSrc(avatarLink: string | null): string {
  if (!avatarLink) {
    return "https://s3.zyner.org/frontpage/assets/noavatar.png";
  }
  return avatarLink;
}

function photoAlt(member: User): string {
  const role = getPrimaryRole(member);

  if (role) {
    return t("team.photo_alt", { name: member.name, role });
  }

  return t("team.photo_alt_name", { name: member.name });
}

function profileLinks(member: User): string[] {
  return (member.links ?? [])
    .map((link) => link.link)
    .filter(
      (link) => link.startsWith("https://") || link.startsWith("http://"),
    );
}

function getPrimaryRole(member: User): string {
  const roleId = member.teams.flatMap((team) => team.roles ?? [])[0];
  if (!roleId) {
    return "";
  }

  return props.roles.find((role) => role.id === roleId)?.name ?? "";
}

function getLinkIcon(linkType: string): string {
  return linkIcons[linkType] || mdiLink;
}
</script>

<style scoped>
.section-intro {
  max-width: 24rem;
}
</style>
