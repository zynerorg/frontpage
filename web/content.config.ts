import { defineCollection, defineContentConfig, z } from "@nuxt/content"

export default defineContentConfig({
  collections: {
    statutes: defineCollection({
      type: "page",
      source: "statutes.md",
      schema: z.object({
        adopted: z.string(),
        meeting: z.string(),
      }),
    }),
  },
})
