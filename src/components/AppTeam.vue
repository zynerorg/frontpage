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
      </v-col>

      <v-col cols="12" md="8">
        <v-row>
          <v-col
            v-for="member in visibleMembers"
            :key="member.id"
            cols="12"
            md="4"
            sm="6"
          >
            <div class="d-flex align-start ga-3">
              <v-avatar class="flex-shrink-0" size="64">
                <v-img alt="" cover :src="getAvatarSrc(member.avatar)" />
              </v-avatar>

              <div>
                <p class="text-title-small font-weight-bold">
                  {{ member.name }}
                </p>

                <p class="text-body-small text-medium-emphasis">
                  @{{ member.id }}
                </p>

                <p
                  v-if="getPrimaryRole(member)"
                  class="text-body-small text-medium-emphasis"
                >
                  {{ getPrimaryRole(member) }}
                </p>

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

        <v-btn
          v-if="hiddenCount"
          class="text-none px-0 mt-4"
          variant="text"
          @click="expanded = !expanded"
        >
          {{
            expanded
              ? t("team.show_less")
              : t("team.show_all", { count: hiddenCount })
          }}
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import type { Role, User } from "@/config";
import { mdiEmail, mdiKey, mdiLink, mdiLinkedin } from "@mdi/js";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useDisplay } from "vuetify";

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
const { xs } = useDisplay();
const expanded = ref(false);
const limit = computed(() => (xs.value ? 4 : 9));

const visibleMembers = computed(() =>
  expanded.value ? props.members : props.members.slice(0, limit.value),
);

const hiddenCount = computed(() =>
  Math.max(props.members.length - limit.value, 0),
);

function getAvatarSrc(avatarLink: string | null): string {
  if (!avatarLink) {
    return "https://s3.zyner.org/frontpage/assets/noavatar.png";
  }
  return avatarLink;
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
