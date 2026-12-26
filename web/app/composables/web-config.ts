export type Partner = {
  id: string
  title: string
  icon?: string
  link?: string | null
  popular?: boolean
}

export type Role = {
  id: string
  name: string
  weight?: number
}

export type UserLink = {
  type: string
  link: string
}

export type User = {
  id: string
  name: string
  avatar: string | null
  teams: { id: string, roles: string[] | null }[]
  links: UserLink[] | null
}

type WebConfig = {
  partners: Partner[]
  roles: Role[]
  users: User[]
}

const emptyConfig: WebConfig = {
  partners: [],
  roles: [],
  users: [],
}

export async function useWebConfig() {
  const { data } = await useAsyncData("web-config", async () => {
    try {
      const loaded = await $fetch<Partial<WebConfig>>("/config.json")

      return {
        partners: loaded.partners ?? [],
        roles: loaded.roles ?? [],
        users: loaded.users ?? [],
      }
    }
    catch {
      return emptyConfig
    }
  }, {
    default: () => emptyConfig,
  })

  return { config: computed(() => data.value ?? emptyConfig) }
}
