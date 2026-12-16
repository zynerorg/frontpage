<template>
  <v-footer absolute app>
    <v-row align="center" justify="space-between" no-gutters>
      <v-col
        class="d-flex justify-center justify-md-start align-center"
        cols="12"
        sm="6"
      >
        <p class="text-body-small">
          © {{ new Date().getFullYear() }} Zyner. {{ $t("footer.rights") }}
        </p>
      </v-col>

      <v-col class="d-flex justify-center justify-md-end" cols="12" sm="6">
        <v-btn
          v-for="(social, i) in socials"
          :key="i"
          color="text"
          :aria-label="social.label"
          :href="social.link"
          :icon="social.icon"
          :title="social.label"
          size="x-small"
          variant="text"
        />
      </v-col>
    </v-row>
  </v-footer>
</template>

<script setup lang="ts">
import {
  mdiDocker,
  mdiEmail,
  mdiGithub,
  mdiInstagram,
  mdiMessageText,
  mdiPhone,
} from "@mdi/js";

const socials = [
  { icon: mdiInstagram, link: "https://instagram.com/zynerofficial", label: "Instagram" },
  { icon: "fa:fab fa-discord", link: "https://go.zyner.org/discord", label: "Discord" },
  { icon: mdiMessageText, link: "https://go.zyner.org/fluxer", label: "Fluxer" },
  { icon: mdiDocker, link: "https://hub.docker.com/u/zyner" },
  { icon: mdiGithub, link: "https://github.com/zynerorg" },
  { icon: mdiPhone, link: "tel:+46108086353" },
  { icon: mdiEmail, link: "mailto:support@zyner.org" },
];
</script>
