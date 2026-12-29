export type ServiceKey = "vm" | "mailcow" | "idp"
export type Login = "ssh" | "password"
export type YubiKeyCount = 0 | 1 | 2
export type DistroId = "debian13" | "custom"
export type Field =
  | "email"
  | "name"
  | "phone"
  | "address"
  | "postalCode"
  | "city"
  | "country"
  | "username"
  | "distroCustom"
  | "sshKey"

export type StepName = "details" | "services" | "vm" | "review"

export type StepItem = {
  name: StepName
  title: string
  icon: string
}

export type JoinValues = {
  email: string
  name: string
  phonePrefix: string
  phone: string
  address: string
  postalCode: string
  city: string
  country: string | null
  vm: boolean
  username: string
  login: Login
  sshKey: string
  distro: DistroId
  distroCustom: string
  mailcow: boolean
  idp: boolean
  yubikeys: YubiKeyCount
}

export type JoinErrors = Partial<Record<Field, string>>

export type ServiceOption = {
  key: ServiceKey
  icon: string
  title: string
  help: string
}

export type ReviewRow = {
  label: string
  value: string
}

export type ReviewGroup = {
  title: string
  rows: ReviewRow[]
}

export type PhoneAvatar = {
  alt: string
  icon: string
  class: string
  ui: {
    root: string
    icon: string
  }
}

export type PhoneCountry = {
  code: string
  prefix: string
  name: string
  avatar?: PhoneAvatar
}

export type PhoneItem = {
  label: string
  description: string
  avatar?: PhoneAvatar
  onSelect: () => void
}

export type ChoiceOption<T extends string | number> = {
  value: T
  label: string
  description?: string
}

export type FaqItem = {
  key: string
  slug: string
}

export const choiceCard = "p-4 border-accented duration-200 hover:border-primary has-data-[state=checked]:border-primary has-data-[state=checked]:ring has-data-[state=checked]:ring-inset has-data-[state=checked]:ring-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
export const choiceUi = {
  fieldset: "grid gap-3 sm:grid-cols-2 lg:gap-4",
  item: choiceCard,
  base: "outline-none!",
  label: "type-item text-highlighted",
  description: "type-small text-toned",
}
export const anyOrientation = null as unknown as undefined
