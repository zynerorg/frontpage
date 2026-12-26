<template>
  <section>
    <div class="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 lg:flex-row lg:items-start lg:justify-center lg:gap-16">
      <div class="w-full max-w-xl lg:shrink-0">
        <UPageHeader
          :description="$t('join.invoice')"
          :headline="$t('join.form_caption')"
          :title="$t('join.title')"
        />

        <UPageBody>
        <UAlert
          v-if="done"
          color="success"
          :description="$t('join.success')"
          variant="subtle"
        />

        <form v-else ref="formRef" novalidate @submit.prevent="submit">
          <p v-if="stepName === 'services'" class="mb-4 text-pretty text-muted">
            {{ $t("join.more") }}
          </p>
          <p v-else-if="stepName === 'vm'" class="mb-4 text-pretty text-muted">
            {{ $t("join.vm_step") }}
          </p>
          <p v-else-if="stepName === 'review'" class="mb-4 text-pretty text-muted">
            {{ $t("join.review_step") }}
          </p>

          <UStepper
            class="w-full"
            :items="stepItems"
            :linear="false"
            :model-value="step"
            size="sm"
            @update:model-value="selectStep"
          >
            <template #indicator="{ item }">
              <UIcon class="size-4" :name="stepIcon(item)" />
            </template>
          </UStepper>

          <div v-if="step === 0" class="mt-6 space-y-4">
            <UFormField
              :class="{ 'join-error': errors.email }"
              :error="errors.email"
              :label="$t('join.email')"
            >
              <UInput
                v-model="values.email"
                autocomplete="email"
                class="w-full"
                :placeholder="$t('join.email_placeholder')"
                type="email"
              />
            </UFormField>

            <UFormField
              :class="{ 'join-error': errors.name }"
              :error="errors.name"
              :label="$t('join.name')"
            >
              <UInput
                v-model="values.name"
                autocomplete="name"
                class="w-full"
                :placeholder="$t('join.name_placeholder')"
              />
            </UFormField>

            <UFormField
              :class="{ 'join-error': errors.phone }"
              :error="errors.phone"
              :label="$t('join.phone')"
            >
              <div
                class="flex items-center rounded-md bg-default ring ring-inset focus-within:ring-2"
                :class="errors.phone ? 'ring-error' : 'ring-accented focus-within:ring-primary'"
              >
                <UDropdownMenu :external-icon="false" :items="phoneItems">
                  <UButton
                    autocomplete="tel-country-code"
                    class="px-2.5"
                    color="neutral"
                    size="sm"
                    type="button"
                    variant="ghost"
                  >
                    <UIcon class="block h-4 w-5 shrink-0" :name="flagIcon(phoneCountry.code)" />
                    <span class="font-normal">{{ phoneCountry.prefix }}</span>
                    <UIcon class="size-5 text-muted" name="i-mdi-menu-down" />
                  </UButton>
                </UDropdownMenu>
                <USeparator class="h-5" orientation="vertical" />
                <UInput
                  v-model="values.phone"
                  autocomplete="tel-national"
                  class="min-w-0 flex-1"
                  type="tel"
                  variant="none"
                />
              </div>
            </UFormField>

            <UFormField
              :class="{ 'join-error': errors.address }"
              :error="errors.address"
              :label="$t('join.address')"
            >
              <UInput
                v-model="values.address"
                autocomplete="street-address"
                class="w-full"
                :placeholder="$t('join.address_placeholder')"
              />
            </UFormField>

            <div class="grid gap-4 sm:grid-cols-12">
              <UFormField
                class="sm:col-span-5"
                :class="{ 'join-error': errors.postalCode }"
                :error="errors.postalCode"
                :label="$t('join.postal')"
              >
                <UInput
                  v-model="values.postalCode"
                  autocomplete="postal-code"
                  class="w-full"
                />
              </UFormField>

              <UFormField
                class="sm:col-span-7"
                :class="{ 'join-error': errors.city }"
                :error="errors.city"
                :label="$t('join.city')"
              >
                <UInput
                  v-model="values.city"
                  autocomplete="address-level2"
                  class="w-full"
                />
              </UFormField>
            </div>

            <UFormField
              :class="{ 'join-error': errors.country }"
              :error="errors.country"
              :label="$t('join.country')"
            >
              <USelect
                v-model="values.country"
                :avatar="values.country ? flagAvatar(values.country) : undefined"
                autocomplete="country"
                class="w-full"
                :items="phoneCountries"
                label-key="name"
                :placeholder="$t('join.country')"
                value-key="code"
              />
            </UFormField>
          </div>

          <div v-else-if="stepName === 'services'" class="mt-6 space-y-3">
            <UButton
              v-for="option in options"
              :key="option.key"
              :aria-pressed="values[option.key] ? 'true' : 'false'"
              block
              :color="values[option.key] ? 'primary' : 'neutral'"
              type="button"
              :variant="values[option.key] ? 'soft' : 'outline'"
              @click="toggle(option.key)"
            >
              <span class="flex w-full items-start gap-3 text-start">
                <span class="min-w-0 flex-1">
                  <span class="block font-medium">{{ option.title }}</span>
                  <span class="mt-0.5 block text-sm font-normal opacity-80">{{ option.help }}</span>
                </span>
                <UIcon
                  v-if="values[option.key]"
                  class="mt-0.5 size-5 shrink-0"
                  name="i-mdi-check"
                />
              </span>
            </UButton>
          </div>

          <div v-else-if="stepName === 'vm'" class="mt-6 space-y-4">
            <UFormField
              :class="{ 'join-error': errors.username }"
              :error="errors.username"
              :help="$t('join.username_hint')"
              :label="$t('join.username')"
            >
              <UInput
                v-model="values.username"
                autocomplete="off"
                class="w-full"
              />
            </UFormField>

            <UFormField
              :class="{ 'join-error': errors.distro }"
              :error="errors.distro"
              :label="$t('join.distro')"
            >
              <USelect
                v-model="values.distro"
                class="w-full"
                :items="distros"
                label-key="label"
                value-key="value"
              />
            </UFormField>

            <UFormField
              v-if="values.distro === 'custom'"
              :class="{ 'join-error': errors.distroCustom }"
              :error="errors.distroCustom"
              :label="$t('join.distro_custom')"
            >
              <UInput v-model="values.distroCustom" class="w-full" />
            </UFormField>

            <UFormField :label="$t('join.login')">
              <UToggleGroup
                active-color="primary"
                active-variant="solid"
                :aria-label="$t('join.login')"
                attached
                class="w-full"
                color="neutral"
                :items="loginItems"
                :model-value="values.login"
                variant="outline"
                @update:model-value="onLogin"
              />
            </UFormField>

            <UFormField
              v-if="values.login !== 'password'"
              :class="{ 'join-error': errors.sshKey }"
              :error="errors.sshKey"
              :help="$t('join.ssh_hint')"
              :label="$t('join.ssh')"
            >
              <UTextarea
                v-model="values.sshKey"
                autoresize
                class="w-full"
                :rows="3"
              />
            </UFormField>
            <UAlert
              v-else
              color="neutral"
              :description="$t('join.password_notice')"
              variant="subtle"
            />
          </div>

          <div v-else class="mt-6 space-y-6">
            <UCard
              v-for="group in review"
              :key="group.title"
              :title="group.title"
            >
              <dl class="grid grid-cols-6 gap-x-6 gap-y-3">
                <div
                  v-for="row in group.rows"
                  :key="row.label"
                  :class="spanClass(row.cols)"
                >
                  <dt class="text-sm text-muted">
                    {{ row.label }}
                  </dt>
                  <dd class="mt-0.5 wrap-break-word whitespace-pre-wrap">
                    {{ row.value }}
                  </dd>
                </div>
              </dl>
            </UCard>
          </div>

          <p class="mt-6 text-sm text-pretty text-muted">
            {{ $t("join.statutes_before") }}<ULink
              class="text-primary underline"
              :to="localePath('/statutes')"
            >{{ $t("join.statutes") }}</ULink>.
          </p>

          <ClientOnly>
            <altcha-widget
              v-if="step === steps.length - 1"
              auto="onload"
              challenge="/api/v1/captcha"
              class="mt-6 block w-full"
              configuration='{"humanInteractionSignature":false}'
              :language="locale"
              @statechange="onCaptchaState"
              @verified="onCaptchaVerified"
            />
          </ClientOnly>

          <div class="mt-6 flex items-center gap-3">
            <UButton
              v-if="step > 0"
              color="neutral"
              :label="$t('join.back')"
              type="button"
              variant="outline"
              @click="back"
            />

            <UButton
              v-if="step < steps.length - 1"
              class="ms-auto"
              :label="$t('join.next')"
              type="button"
              @click="next"
            />
            <UButton
              v-else
              class="ms-auto"
              :label="$t('join.submit')"
              :loading="sending"
              type="submit"
            />
          </div>

          <UAlert
            v-if="failed"
            class="mt-3"
            color="error"
            :description="captchaFailed ? $t('join.captcha_error') : $t('join.error')"
            variant="subtle"
          />
        </form>
        </UPageBody>
      </div>

      <aside class="w-full max-w-md">
        <UPageHeader
          :as="{ title: 'h2' }"
          :headline="$t('join.faq_caption')"
          :title="$t('join.faq_title')"
        />

        <UPageBody>
        <UPageFeature
          v-for="item in faq"
          :key="item"
          orientation="vertical"
          :title="$t(`join.faq.${item}_q`)"
        >
          <template #description>
            <template v-if="item === 'contact' || item === 'member'">
              {{ $t(`join.faq.${item}_a`) }}<ULink class="text-primary underline" to="mailto:ops@zyner.org">ops@zyner.org</ULink>.
            </template>
            <template v-else>
              {{ $t(`join.faq.${item}_a`) }}
            </template>
          </template>
        </UPageFeature>
        </UPageBody>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
type ServiceKey = "vm" | "mailcow" | "idp"
type Login = "ssh" | "password"
type DistroId = "debian13" | "custom"
type Field =
  | "email"
  | "name"
  | "phone"
  | "address"
  | "postalCode"
  | "city"
  | "country"
  | "username"
  | "distro"
  | "distroCustom"
  | "sshKey"
type StepName = "details" | "services" | "vm" | "review"
type StepItem = { title: string, icon: string, index: number }
type AltchaWidget = HTMLElement & { verify?: () => Promise<unknown> }

const distroIds = ["debian13", "custom"] as const
const faq = ["cost", "who", "included", "address", "member", "contact"] as const
const stepIcons: Record<StepName, string> = {
  details: "i-mdi-account",
  services: "i-mdi-apps",
  vm: "i-mdi-server",
  review: "i-mdi-clipboard-check-outline",
}

function flagAvatar(code?: string) {
  const icon = flagIcon(code)
  if (!icon) {
    return undefined
  }

  return {
    alt: "",
    icon,
    class: "size-auto h-4 w-5 rounded-none bg-transparent",
    ui: {
      root: "size-auto h-4 w-5 rounded-none bg-transparent",
      icon: "h-4 w-5",
    },
  }
}

const { locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const title = computed(() => $t("pages.join.title"))
const description = computed(() => $t("pages.join.description"))

useSeoMeta({
  description,
  ogDescription: description,
  ogTitle: title,
  twitterDescription: description,
})

useSchemaOrg(computed(() => [
  defineWebPage({ "@type": "FAQPage" }),
  ...faq.map(item => defineQuestion({
    name: $t(`join.faq.${item}_q`),
    acceptedAnswer: item === "contact" || item === "member"
      ? `${$t(`join.faq.${item}_a`)}ops@zyner.org.`
      : $t(`join.faq.${item}_a`),
  })),
]))

useHead(() => ({
  script: [
    discordPreview({
      title: title.value,
      description: description.value,
      pageUrl: `https://zyner.org${route.path}`,
      joinLabel: $t("nav.join"),
      joinUrl: `https://zyner.org${localePath("/join")}`,
      aboutLabel: $t("nav.about"),
      aboutUrl: `https://zyner.org${localePath("/statutes")}`,
    }),
  ],
}))
const formRef = useTemplateRef<HTMLFormElement>("formRef")
const sending = ref(false)
const done = ref(false)
const failed = ref(false)
const captchaFailed = ref(false)
const captcha = ref("")
const step = ref(0)
const attempted = ref(false)
const errors = reactive<Partial<Record<Field, string>>>({})

const values = reactive({
  email: "",
  name: "",
  phonePrefix: "+46",
  phone: "",
  address: "",
  postalCode: "",
  city: "",
  country: null as string | null,
  vm: route.query.vm === "1",
  username: "",
  login: "ssh" as Login,
  sshKey: "",
  distro: "",
  distroCustom: "",
  mailcow: false,
  idp: false,
})

const steps = computed<StepName[]>(() =>
  values.vm
    ? ["details", "services", "vm", "review"]
    : ["details", "services", "review"],
)

const stepName = computed(() => steps.value[step.value])

const stepItems = computed<StepItem[]>(() =>
  steps.value.map((name, index) => ({
    title: $t(`join.${name}`),
    icon: stepIcons[name],
    index,
  })),
)

const phoneCountries = computed(() => [
  { code: "SE", prefix: "+46", name: $t("join.phone_se"), avatar: flagAvatar("SE") },
  { code: "NO", prefix: "+47", name: $t("join.phone_no"), avatar: flagAvatar("NO") },
  { code: "FI", prefix: "+358", name: $t("join.phone_fi"), avatar: flagAvatar("FI") },
  { code: "DK", prefix: "+45", name: $t("join.phone_dk"), avatar: flagAvatar("DK") },
  { code: "US", prefix: "+1", name: $t("join.phone_us"), avatar: flagAvatar("US") },
])

const phoneCountry = computed(() =>
  phoneCountries.value.find(country => country.prefix === values.phonePrefix)
  ?? phoneCountries.value[0],
)

const phoneItems = computed(() => [phoneCountries.value.map(country => ({
  label: country.name,
  description: country.prefix,
  avatar: country.avatar,
  onSelect: () => {
    values.phonePrefix = country.prefix
  },
}))])

const distros = computed(() =>
  distroIds.map(id => ({
    value: id,
    label: $t(`join.distros.${id}`),
  })),
)

const loginItems = computed(() => [
  { label: $t("join.login_ssh"), value: "ssh", type: "button" },
  { label: $t("join.login_password"), value: "password", type: "button" },
])

const options = computed(() => [
  { key: "vm" as const, title: $t("join.vm"), help: $t("join.vm_help") },
  { key: "mailcow" as const, title: "Mailcow", help: $t("join.mailcow_help") },
  { key: "idp" as const, title: $t("join.idp"), help: $t("join.idp_help") },
])

const review = computed(() => {
  const yes = $t("join.yes")
  const no = $t("join.no")
  const groups = [
    {
      title: $t("join.details"),
      rows: [
        { label: $t("join.name"), value: values.name.trim(), cols: 6 },
        { label: $t("join.phone"), value: phoneNumber(), cols: 6 },
        { label: $t("join.email"), value: values.email.trim(), cols: 12 },
        { label: $t("join.address"), value: values.address.trim(), cols: 12 },
        { label: $t("join.postal"), value: values.postalCode.trim(), cols: 4 },
        { label: $t("join.city"), value: values.city.trim(), cols: 4 },
        { label: $t("join.country"), value: countryName(), cols: 4 },
      ],
    },
    {
      title: $t("join.services"),
      rows: [
        { label: $t("join.vm"), value: values.vm ? yes : no, cols: 4 },
        { label: "Mailcow", value: values.mailcow ? yes : no, cols: 4 },
        { label: $t("join.idp"), value: values.idp ? yes : no, cols: 4 },
      ],
    },
  ]

  if (!values.vm) {
    return groups
  }

  const distro = distros.value.find(item => item.value === values.distro)
  const vm = [
    { label: $t("join.username"), value: values.username.trim(), cols: 6 },
    {
      label: $t("join.login"),
      value: values.login === "password" ? $t("join.login_password") : $t("join.login_ssh"),
      cols: 6,
    },
    {
      label: $t("join.distro"),
      value: values.distro === "custom" ? values.distroCustom.trim() : (distro?.label ?? ""),
      cols: 12,
    },
  ]

  if (values.login !== "password") {
    vm.splice(2, 0, {
      label: $t("join.ssh"),
      value: values.sshKey.trim(),
      cols: 12,
    })
  }

  groups.push({ title: $t("join.vm"), rows: vm })
  return groups
})

watch(() => values.vm, (on) => {
  if (on) {
    return
  }

  const last = steps.value.length - 1

  if (step.value > last) {
    attempted.value = false
    clearErrors()
    step.value = last
  }
})

watch(step, () => {
  captcha.value = ""
  captchaFailed.value = false
})

watch(values, () => {
  if (attempted.value) {
    validateCurrent()
  }
})

function stepIcon(item: StepItem) {
  return item.index < step.value ? "i-mdi-check" : item.icon
}

function spanClass(cols: number) {
  if (cols === 6) {
    return "col-span-6 sm:col-span-3"
  }

  if (cols === 4) {
    return "col-span-6 sm:col-span-2"
  }

  return "col-span-6"
}

function toggle(key: ServiceKey) {
  values[key] = !values[key]
}

function onLogin(value: unknown) {
  if (value === "ssh" || value === "password") {
    values.login = value
  }
}

function clearErrors() {
  for (const key of Object.keys(errors) as Field[]) {
    delete errors[key]
  }
}

function nationalDigits(value: string) {
  const trimmed = value.trim()

  if (!/^\d+(?:[ -]\d+)*$/.test(trimmed)) {
    return ""
  }

  return trimmed.replace(/[ -]/g, "").replace(/^0/, "")
}

function phoneNumber() {
  const digits = nationalDigits(values.phone)

  if (!digits) {
    return ""
  }

  return `${values.phonePrefix}${digits}`
}

function countryName() {
  return phoneCountries.value.find(country => country.code === values.country)?.name ?? ""
}

function required(value: string) {
  return value.trim().length > 0 || $t("join.required")
}

function emailRule(value: string) {
  const email = value.trim()

  if (!email) {
    return $t("join.required")
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || $t("join.email_invalid")
}

function phoneRule() {
  if (!values.phonePrefix.trim() || !values.phone.trim()) {
    return $t("join.required")
  }

  return /^\+[1-9]\d{7,14}$/.test(phoneNumber()) || $t("join.phone_invalid")
}

function countryRule(value: string | null) {
  return phoneCountries.value.some(country => country.code === value) || $t("join.required")
}

function usernameRule(value: string) {
  const name = value.trim()

  if (!name) {
    return $t("join.required")
  }

  return /^[a-z][a-z0-9-]{0,31}$/.test(name) || $t("join.username_invalid")
}

function sshRule(value: string) {
  const key = value.trim()

  if (!key) {
    return $t("join.required")
  }

  if (/private key/i.test(key) || !/^(ssh-|ecdsa-sha2-|sk-)/.test(key)) {
    return $t("join.ssh_invalid")
  }

  return true
}

function distroRule(value: string) {
  return distroIds.includes(value as DistroId) || $t("join.required")
}

function check(field: Field, result: true | string) {
  if (result === true) {
    return
  }

  errors[field] = result
}

function validateCurrent() {
  clearErrors()
  const name = stepName.value

  if (name === "details") {
    check("email", emailRule(values.email))
    check("name", required(values.name))
    check("phone", phoneRule())
    check("address", required(values.address))
    check("postalCode", required(values.postalCode))
    check("city", required(values.city))
    check("country", countryRule(values.country))
  }

  if (name === "vm") {
    check("username", usernameRule(values.username))
    check("distro", distroRule(values.distro))

    if (values.distro === "custom") {
      check("distroCustom", required(values.distroCustom))
    }

    if (values.login !== "password") {
      check("sshKey", sshRule(values.sshKey))
    }
  }

  return Object.keys(errors).length === 0
}

async function focusInvalid() {
  await nextTick()
  const field = formRef.value?.querySelector<HTMLElement>(".join-error input, .join-error textarea")
    ?? formRef.value?.querySelector<HTMLElement>(".join-error button")

  field?.scrollIntoView({ block: "center", behavior: "smooth" })
  field?.focus({ preventScroll: true })
}

function selectStep(value: string | number | undefined) {
  const index = typeof value === "number" ? value : Number(value)

  if (!Number.isInteger(index)) {
    return
  }

  void go(index)
}

async function go(index: number) {
  if (index === step.value) {
    return
  }

  failed.value = false

  if (index < step.value) {
    attempted.value = false
    clearErrors()
    step.value = index
    return
  }

  attempted.value = true

  if (!validateCurrent()) {
    await focusInvalid()
    return
  }

  attempted.value = false
  clearErrors()
  step.value = Math.min(index, step.value + 1)
  await nextTick()
  formRef.value?.querySelector<HTMLElement>("input, textarea")?.focus()
}

function back() {
  failed.value = false
  captchaFailed.value = false
  attempted.value = false
  clearErrors()
  step.value -= 1
}

async function next() {
  await go(step.value + 1)
}

function onCaptchaVerified(event: Event) {
  const detail = (event as CustomEvent<{ payload?: string }>).detail
  captcha.value = detail?.payload ?? ""

  if (captchaFailed.value) {
    captchaFailed.value = false
    failed.value = false
  }
}

function onCaptchaState(event: Event) {
  const state = (event as CustomEvent<{ state?: string }>).detail?.state

  if (state !== "verified") {
    captcha.value = ""
  }
}

function captchaPayload() {
  if (captcha.value) {
    return captcha.value
  }

  const widget = formRef.value?.querySelector("altcha-widget")
  const input = formRef.value?.querySelector<HTMLInputElement>('input[name="altcha"]')
    ?? widget?.shadowRoot?.querySelector<HTMLInputElement>('input[name="altcha"]')

  return input?.value ?? ""
}

function resetCaptcha() {
  captcha.value = ""
  const widget = formRef.value?.querySelector<AltchaWidget>("altcha-widget")
  void widget?.verify?.()
}

async function submit() {
  if (sending.value) {
    return
  }

  failed.value = false
  captchaFailed.value = false

  if (step.value < steps.value.length - 1) {
    await next()
    return
  }

  attempted.value = true

  if (!validateCurrent()) {
    await focusInvalid()
    return
  }

  const payload = captchaPayload()

  if (!payload) {
    failed.value = true
    captchaFailed.value = true
    return
  }

  sending.value = true

  try {
    const response = await fetch("/api/v1/membership", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: values.email.trim(),
        name: values.name.trim(),
        phone: phoneNumber(),
        address: values.address.trim(),
        postalCode: values.postalCode.trim(),
        city: values.city.trim(),
        country: countryName(),
        vm: values.vm
          ? {
              username: values.username.trim(),
              login: values.login === "password" ? "password" : "ssh",
              ...(values.login === "password" ? {} : { sshKey: values.sshKey.trim() }),
              distro: values.distro,
              ...(values.distro === "custom" ? { distroCustom: values.distroCustom.trim() } : {}),
            }
          : null,
        mailcow: values.mailcow,
        idp: values.idp,
        statutes: true,
        captcha: payload,
      }),
    })

    if (!response.ok) {
      const problem = await response.json().catch(() => null) as { error?: string } | null

      if (problem?.error === "captcha is invalid") {
        captchaFailed.value = true
        resetCaptcha()
      }

      throw new Error(String(response.status))
    }

    done.value = true
  } catch {
    failed.value = true
  } finally {
    sending.value = false
  }
}
</script>
