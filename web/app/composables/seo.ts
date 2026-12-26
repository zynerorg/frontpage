import source from "~/content/stadgar.md?raw"
import { splitFrontmatter, statutesAdoption } from "~/stadgar/frontmatter"

const image = "https://s3.zyner.org/frontpage/assets/hero.png"

const home = {
  sv: {
    documentTitle: "Zyner - Ideell förening för IT-entusiaster",
    title: "Zyner - en ideell förening",
    description: "Vi främjar intresse för IT. Medlemskapet kostar 100 kr i månaden och inkluderar en egen virtuell maskin.",
  },
}

export function usePageSeo() {
  const { locale, t: $t } = useI18n()
  const localePath = useLocalePath()
  const route = useRoute()
  const routeBaseName = useRouteBaseName()
  const { frontmatter } = splitFrontmatter(source)
  const canonical = computed(() => `https://zyner.org${route.path}`)

  const page = computed(() => {
    const name = routeBaseName(route)

    if (name === "timeline") {
      const title = $t("timeline.title")
      return {
        documentTitle: `${title} - Zyner`,
        title,
        description: $t("timeline.intro"),
      }
    }

    if (name === "join") {
      const title = $t("join.title")
      return {
        documentTitle: `${title} - Zyner`,
        title,
        description: $t("join.invoice"),
      }
    }

    if (name === "statutes") {
      const title = $t("statutes.title")
      return {
        documentTitle: `${title} - Zyner`,
        title,
        description: statutesAdoption($t, frontmatter),
      }
    }

    if (name === "statutes-edit") {
      const title = $t("statutes.propose_title")
      return {
        documentTitle: `${title} - Zyner`,
        title,
        description: $t("statutes.propose_help"),
      }
    }

    if (locale.value === "en") {
      const title = `Zyner - ${$t("hero.title")}`
      return {
        documentTitle: title,
        title,
        description: $t("hero.subtitle"),
      }
    }

    return home.sv
  })

  const discordEmbed = computed(() => JSON.stringify({
    component: {
      type: 17,
      accent_color: 2201331,
      components: [
        {
          type: 10,
          content: `## [${page.value.title}](${canonical.value})\n${page.value.description}`,
        },
        {
          type: 12,
          items: [
            {
              media: { url: image },
              description: page.value.title,
            },
          ],
        },
        { type: 14, divider: true, spacing: 1 },
        {
          type: 1,
          components: [
            { type: 2, style: 5, label: $t("nav.join"), url: `https://zyner.org${localePath("/join")}` },
            { type: 2, style: 5, label: $t("nav.about"), url: `https://zyner.org${localePath("/statutes")}` },
          ],
        },
      ],
    },
  }))

  return { canonical, discordEmbed, image, locale, page }
}
