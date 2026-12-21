export type StatutesFrontmatter = {
  adopted: string
  meeting: string
}

const fence = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/

export function splitFrontmatter(markdown: string): {
  frontmatter: StatutesFrontmatter
  body: string
} {
  const frontmatter: StatutesFrontmatter = { adopted: "", meeting: "" }
  const match = fence.exec(markdown)

  if (!match) {
    return { frontmatter, body: markdown }
  }

  for (const line of (match[1] ?? "").split(/\r?\n/)) {
    const trimmed = line.trim()

    if (!trimmed || trimmed.startsWith("#")) {
      continue
    }

    const colon = trimmed.indexOf(":")

    if (colon === -1) {
      continue
    }

    const key = trimmed.slice(0, colon).trim()
    let value = trimmed.slice(colon + 1).trim()

    if (
      value.length >= 2
      && ((value.startsWith("\"") && value.endsWith("\""))
        || (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1)
    }

    if (key === "adopted" || key === "meeting") {
      frontmatter[key] = value
    }
  }

  return {
    frontmatter,
    body: markdown.slice(match[0].length),
  }
}

export function statutesAdoption(
  t: (key: string, params?: Record<string, string | number>) => string,
  frontmatter: StatutesFrontmatter,
) {
  if (!frontmatter.adopted) {
    return ""
  }

  switch (frontmatter.meeting) {
    case "ordinary": {
      return t("statutes.adopted.ordinary", { date: frontmatter.adopted })
    }
    case "extraordinary": {
      return t("statutes.adopted.extraordinary", { date: frontmatter.adopted })
    }
    default: {
      return ""
    }
  }
}
