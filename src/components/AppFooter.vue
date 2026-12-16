<template>
  <v-footer app>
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
          v-for="social in socials"
          :key="social.link"
          :aria-label="social.label"
          color="text"
          :href="social.link"
          :icon="social.icon"
          :rel="social.link.startsWith('http') ? 'noopener noreferrer' : undefined"
          size="x-small"
          :target="social.link.startsWith('http') ? '_blank' : undefined"
          :title="social.label"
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
  mdiPhone,
} from "@mdi/js";

const socials = [
  { icon: mdiInstagram, link: "https://instagram.com/zynerofficial", label: "Instagram" },
  { icon: "fa:fab fa-discord", link: "https://go.zyner.org/discord", label: "Discord" },
  { icon: "fa:fas fa-comments", link: "https://go.zyner.org/fluxer", label: "Fluxer" },
  { icon: mdiDocker, link: "https://hub.docker.com/u/zyner", label: "Docker" },
  { icon: mdiGithub, link: "https://github.com/zynerorg", label: "GitHub" },
  { icon: mdiPhone, link: "tel:+46108086353", label: "+46 10 808 63 53" },
  { icon: mdiEmail, link: "mailto:support@zyner.org", label: "support@zyner.org" },
];
</script>
