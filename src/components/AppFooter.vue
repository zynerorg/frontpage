<template>
  <v-footer class="flex-grow-0 px-0">
    <v-container class="py-4">
      <v-row align="center" justify="space-between">
        <v-col
          class="d-flex align-center justify-center justify-md-start ga-4"
          cols="12"
          md="auto"
        >
          <router-link class="d-flex align-center flex-shrink-0 text-decoration-none" to="/">
            <v-img
              alt="Zyner logo"
              height="40"
              rounded="lg"
              src="https://s3.zyner.org/brand/logo.svg"
              width="40"
            />
          </router-link>

          <div class="d-flex flex-column align-center align-md-start ga-1">
            <div class="text-body-small">
              © {{ new Date().getFullYear() }} Zyner. {{ $t("footer.rights") }}
            </div>
            <div class="text-body-small text-medium-emphasis">
              {{ $t("footer.org", { number: "802551-0390" }) }}
              ·
              <a
                class="text-medium-emphasis"
                href="https://go.zyner.org/stadgar"
                rel="noopener noreferrer"
                target="_blank"
              >{{ $t("nav.about") }}</a>
            </div>
          </div>
        </v-col>

        <v-col
          class="d-flex flex-wrap justify-center justify-md-end align-center ga-1 mt-2 mt-md-0"
          cols="12"
          md="auto"
        >
          <v-btn
            v-for="social in socials"
            :key="social.link"
            :aria-label="social.label"
            color="text"
            :href="social.link"
            :icon="social.icon"
            rel="noopener noreferrer"
            size="small"
            target="_blank"
            :title="social.label"
            variant="text"
          />

          <v-btn
            v-for="contact in contacts"
            :key="contact.link"
            class="text-none"
            color="text"
            :href="contact.link"
            :prepend-icon="contact.icon"
            size="small"
            slim
            :text="contact.label"
            variant="text"
          />
        </v-col>
      </v-row>
    </v-container>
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
];

const contacts = [
  { icon: mdiPhone, link: "tel:+46108086353", label: "+46 10 808 63 53" },
  { icon: mdiEmail, link: "mailto:support@zyner.org", label: "support@zyner.org" },
];
</script>
