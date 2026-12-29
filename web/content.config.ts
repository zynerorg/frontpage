import { defineCollection, defineContentConfig, z } from "@nuxt/content"
import { defineSitemapSchema } from "@nuxtjs/sitemap/content"

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: "page",
      source: "*/blog/*.md",
      schema: z.object({
        author: z.string(),
        date: z.string(),
        locale: z.string(),
        tags: z.array(z.enum(["hosting", "membership", "mirror"])).max(3).default([]),
        timeline: z.string().optional(),
        slug: z.string(),
        cover: z.string().optional(),
        sitemap: defineSitemapSchema({
          z,
          name: "blog",
          onUrl(url) {
            url.loc = url.loc.replace(/^\/en\//, "/")
          },
        }),
      }),
    }),
    help: defineCollection({
      type: "page",
      source: "*/help/*.md",
      schema: z.object({
        locale: z.string(),
        slug: z.string(),
        category: z.enum(["membership", "payment", "resources", "mirror", "association"]),
        order: z.number(),
        sitemap: defineSitemapSchema({
          z,
          name: "help",
          onUrl(url) {
            url.loc = url.loc.replace(/^\/en\//, "/")
          },
        }),
      }),
    }),
    statutes: defineCollection({
      type: "page",
      source: {
        include: "sv/*.md",
        prefix: "",
      },
      schema: z.object({
        adopted: z.string(),
        meeting: z.string(),
      }),
    }),
  },
})
