import { createVuetify } from "vuetify";
import { fa } from "vuetify/iconsets/fa";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";
import "@fontsource/roboto/latin.css";
import "@fontsource/roboto/latin-ext.css";
import "vuetify/styles";
import "@fortawesome/fontawesome-free/css/all.css";
import "@mdi/font/css/materialdesignicons.css";

// Translations
import { sv, en } from "vuetify/locale";

function savedTheme() {
  if (typeof localStorage === "undefined") {
    return "system";
  }

  const saved = localStorage.getItem("zyner.org.theme");

  if (saved === "light" || saved === "dark" || saved === "system") {
    return saved;
  }

  return "system";
}

export default createVuetify({
  theme: {
    defaultTheme: savedTheme(),
  },
  icons: {
    defaultSet: "mdi",
    aliases,
    sets: {
      mdi,
      fa,
    },
  },
});
