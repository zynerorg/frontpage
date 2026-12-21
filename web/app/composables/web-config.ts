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

let pending: Promise<void> | undefined

export function useWebConfig() {
  const config = useState<WebConfig>("web-config", () => emptyConfig)

  onMounted(() => {
    pending ??= loadConfig(config)
  })

  return { config }
}

async function loadConfig(config: Ref<WebConfig>) {
  try {
    const data = await $fetch<Partial<WebConfig>>("/config.json")

    config.value = {
      partners: data.partners ?? [],
      roles: data.roles ?? [],
      users: data.users ?? [],
    }
  }
  catch {
    config.value = emptyConfig
  }
}
