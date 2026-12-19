<template>
  <v-container class="pt-20 pt-md-24 pb-16" lang="sv">
    <div v-html="statutes" />
  </v-container>
</template>

<script setup lang="ts">
import { Lexer, Parser, Renderer, type Tokens } from "marked";
import source from "@/content/stadgar.md?raw";

class StatutesRenderer extends Renderer {
  part = false;

  inList = 0;

  heading({ tokens, depth }: Tokens.Heading) {
    const text = this.parser.parseInline(tokens);

    if (depth === 1 && !this.part) {
      this.part = true;

      return `<h1 class="text-display-small font-weight-bold mb-2">${text}</h1>`;
    }

    if (depth === 2) {
      return `<h2 class="text-headline-medium font-weight-bold mt-12 mb-3 pt-6 border-t">${text}</h2>`;
    }

    return `<h3 class="text-title-large font-weight-bold mt-8 mb-2">${text}</h3>`;
  }

  blockquote({ tokens }: Tokens.Blockquote) {
    return `<blockquote class="text-body-large text-medium-emphasis ma-0 ps-0">${this.parser.parse(tokens)}</blockquote>`;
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

const statutes = new Parser({ renderer }).parse(Lexer.lex(source));
</script>
