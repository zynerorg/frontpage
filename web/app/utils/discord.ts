const image = "https://s3.zyner.org/frontpage/assets/hero.png"

export function discordPreview(options: {
  title: string
  description: string
  pageUrl: string
  joinLabel: string
  joinUrl: string
  aboutLabel: string
  aboutUrl: string
}) {
  return {
    id: "discord:component-embed",
    type: "application/json" as const,
    innerHTML: JSON.stringify({
      component: {
        type: 17,
        accent_color: 2201331,
        components: [
          {
            type: 10,
            content: `## [${options.title}](${options.pageUrl})\n${options.description}`,
          },
          {
            type: 12,
            items: [
              {
                media: { url: image },
                description: options.title,
              },
            ],
          },
          { type: 14, divider: true, spacing: 1 },
          {
            type: 1,
            components: [
              { type: 2, style: 5, label: options.joinLabel, url: options.joinUrl },
              { type: 2, style: 5, label: options.aboutLabel, url: options.aboutUrl },
            ],
          },
        ],
      },
    }),
  }
}
