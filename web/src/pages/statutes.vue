<template>
  <v-container class="pt-20 pt-md-24 pb-16">
    <div class="d-flex align-center flex-wrap ga-4 mb-2">
      <h1 class="text-display-small font-weight-bold ma-0">
        {{ t("statutes.title") }}
      </h1>

      <v-btn
        class="text-none"
        :loading="exporting"
        :prepend-icon="mdiFilePdfBox"
        :ripple="false"
        size="small"
        variant="tonal"
        @click="exportPdf"
      >
        {{ t("statutes.download") }}
      </v-btn>
    </div>

    <div v-if="adoption" class="text-body-large text-medium-emphasis">
      {{ adoption }}
    </div>

    <div lang="sv" v-html="statutes" />
  </v-container>
</template>

<script setup lang="ts">
import { mdiFilePdfBox } from "@mdi/js";
import { Lexer, Parser, Renderer, type Tokens } from "marked";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import source from "@/content/stadgar.md?raw";
import { splitFrontmatter } from "@/stadgar/frontmatter";
import { downloadStatutesPdf } from "@/stadgar/pdf";

const { t } = useI18n();
const exporting = ref(false);
const { frontmatter, body } = splitFrontmatter(source);
const adopted = frontmatter.adopted;
const meeting = frontmatter.meeting;

const adoption = computed(() => {
  if (!adopted) {
    return "";
  }

  switch (meeting) {
    case "ordinary": {
      return t("statutes.adopted.ordinary", { date: adopted });
    }
    case "extraordinary": {
      return t("statutes.adopted.extraordinary", { date: adopted });
    }
    default: {
      return "";
    }
  }
});

async function exportPdf() {
  exporting.value = true;

  try {
    await downloadStatutesPdf(source, t("statutes.title"), adoption.value);
  } finally {
    exporting.value = false;
  }
}

class StatutesRenderer extends Renderer {
  inList = 0;

  heading({ tokens, depth }: Tokens.Heading) {
    const text = this.parser.parseInline(tokens);

    if (depth === 1) {
      return `<h2 class="text-headline-medium font-weight-bold mt-12 mb-3 pt-6 border-t">${text}</h2>`;
    }

    return `<h3 class="text-title-large font-weight-bold mt-8 mb-2">${text}</h3>`;
  }

  paragraph({ tokens }: Tokens.Paragraph) {
    const text = this.parser.parseInline(tokens);
    const margin = this.inList > 0 ? " ma-0" : "";

    return `<p class="text-body-large${margin}">${text}</p>`;
  }

  strong({ tokens }: Tokens.Strong) {
    return `<strong class="font-weight-bold">${this.parser.parseInline(tokens)}</strong>`;
  }

  list(token: Tokens.List) {
    this.inList += 1;

    const start = typeof token.start === "number" ? token.start : 1;
    const items = token.items
      .map((item) => `<li class="mb-2">${this.parser.parse(item.tokens)}</li>`)
      .join("");

    this.inList -= 1;

    const startAttr = start > 1 ? ` start="${start}"` : "";

    return `<ol class="text-body-large ps-8 my-3"${startAttr}>${items}</ol>`;
  }
}

const renderer = new StatutesRenderer();

const statutes = new Parser({ renderer }).parse(Lexer.lex(body));
</script>
