<template>
  <div>
    <AppPageHeader :description="$t('join.intro')" :title="$t('join.title')" />

    <AppPageBody>
      <template #aside>
        <JoinTerms class="mb-8 lg:hidden" />
        <JoinSteps
          ref="stepsRef"
          class="scroll-mt-20"
          :current="step"
          :done="done"
          :items="stepItems"
          @select="go"
        />
        <JoinTerms class="mt-8 hidden lg:block" />
      </template>

      <section :aria-labelledby="done ? undefined : 'join-step'">
        <div role="status">
          <UAlert
            v-if="done"
            ref="doneRef"
            class="scroll-mt-24 outline-none"
            color="success"
            :description="$t('join.success')"
            icon="i-ph-check-circle"
            tabindex="-1"
            :ui="{ description: 'text-base text-highlighted opacity-100' }"
            variant="soft"
          />
        </div>

        <noscript v-if="!done" class="type-body mb-6 block text-toned">{{ $t("join.no_script") }}</noscript>

        <form
          v-if="!done"
          ref="formRef"
          class="scroll-mt-24"
          novalidate
          onsubmit="return false"
          @submit.prevent="submit"
        >
          <h2
            id="join-step"
            ref="headingRef"
            class="type-group text-highlighted outline-none"
            tabindex="-1"
          >
            {{ $t(stepTitles[stepName]) }}
          </h2>
          <p v-if="stepName === 'services'" class="type-body mt-2 text-pretty text-toned">
            {{ $t("join.more") }}
          </p>
          <p v-else-if="stepName === 'vm'" class="type-body mt-2 text-pretty text-toned">
            {{ $t("join.vm_step") }}
          </p>
          <p v-else-if="stepName === 'review'" class="type-body mt-2 text-pretty text-toned">
            {{ $t("join.review_step") }}
          </p>
          <p v-if="stepName === 'details' || stepName === 'vm'" class="type-body mt-2 text-toned">
            {{ $t("join.all_required") }}
          </p>

          <JoinDetails
            v-if="step === 0"
            :errors="errors"
            :phone-countries="phoneCountries"
            :phone-country="phoneCountry"
            :phone-items="phoneItems"
            :values="values"
          />
          <JoinServices
            v-else-if="stepName === 'services'"
            aria-labelledby="join-step"
            :options="options"
            :values="values"
            :yubikeys="yubikeys"
          />
          <JoinVm
            v-else-if="stepName === 'vm'"
            :distros="distros"
            :errors="errors"
            :login-items="loginItems"
            :values="values"
          />
          <JoinReview
            v-else
            :groups="review"
          />

          <template v-if="stepName === 'review'">
            <p class="type-body mt-8 text-pretty text-toned">
              {{ $t("join.statutes_before") }}<ULink
                class="text-link"
                target="_blank"
                :to="localePath('/statutes')"
              >{{ $t("join.statutes") }}<span class="sr-only"> {{ $t("join.new_tab") }}</span></ULink>.
            </p>

            <div class="join-captcha mt-6 min-h-20">
              <ClientOnly>
                <altcha-widget
                  auto="onload"
                  challenge="/api/v1/captcha"
                  class="block w-full"
                  configuration='{"humanInteractionSignature":false}'
                  :language="locale"
                  @statechange="onCaptchaState"
                  @verified="onCaptchaVerified"
                />
              </ClientOnly>
            </div>
          </template>

          <div class="mt-8 flex items-center gap-3">
            <UButton
              v-if="step > 0"
              color="neutral"
              :label="$t('join.back')"
              size="xl"
              type="button"
              variant="soft"
              @click="back"
            />

            <UButton
              v-if="step < steps.length - 1"
              class="ms-auto"
              :label="$t('join.next')"
              size="xl"
              type="submit"
            />
            <UButton
              v-else
              class="ms-auto"
              :label="$t('join.submit')"
              :loading="sending"
              size="xl"
              type="submit"
            />
          </div>

          <div role="alert">
            <UAlert
              v-if="failed"
              class="mt-6"
              color="error"
              :description="captchaFailed ? $t('join.captcha_error') : $t('join.error')"
              icon="i-ph-warning-circle"
              :ui="{ description: 'text-base opacity-100' }"
              variant="soft"
            />
          </div>
        </form>
      </section>

      <JoinFaq class="mt-16 lg:mt-20" :items="faq" />
    </AppPageBody>
  </div>
</template>

<script setup lang="ts">
import type { ComponentPublicInstance } from "vue"
import type { ChoiceOption, DistroId, Field, JoinErrors, JoinValues, Login, ServiceOption, StepItem, StepName, YubiKeyCount } from "~/components/join/types"

type AltchaWidget = HTMLElement & { verify?: () => Promise<unknown> }

const distroIds = ["debian13", "custom"] as const
const faq = [
  { key: "included", slug: "what-is-included" },
  { key: "pay", slug: "membership-fee" },
  { key: "unpaid", slug: "unpaid-fee" },
  { key: "leave", slug: "leave" },
  { key: "after", slug: "how-to-join" },
]
const stepTitles: Record<StepName, string> = {
  details: "join.form_title",
  services: "join.services",
  vm: "join.vm_title",
  review: "join.review",
}
const stepIcons: Record<StepName, string> = {
  details: "i-ph-user",
  services: "i-ph-squares-four",
  vm: "i-ph-hard-drives",
  review: "i-ph-clipboard-text",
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

usePageSeo({ title, description, cover: "i-ph-identification-card-fill" })

useSchemaOrg(computed(() => [
  defineWebPage({ "@type": "FAQPage" }),
  ...faq.map(item => defineQuestion({
    name: $t(`join.faq.${item.key}_q`),
    acceptedAnswer: $t(`join.faq.${item.key}_a`, { email: "styrelsen@zyner.org" }),
  })),
]))

const formRef = useTemplateRef<HTMLFormElement>("formRef")
const stepsRef = useTemplateRef<ComponentPublicInstance>("stepsRef")
const headingRef = useTemplateRef<HTMLElement>("headingRef")
const doneRef = useTemplateRef<ComponentPublicInstance>("doneRef")
const sending = ref(false)
const done = ref(false)
const failed = ref(false)
const captchaFailed = ref(false)
const captcha = ref("")
const step = useState("join-step", () => 0)
const attempted = ref(false)
const errors = reactive<JoinErrors>({})

const values = useState<JoinValues>("join", () => ({
  email: "",
  name: "",
  phonePrefix: "+46",
  phone: "",
  address: "",
  postalCode: "",
  city: "",
  country: null,
  vm: false,
  username: "",
  login: "ssh",
  sshKey: "",
  distro: "debian13",
  distroCustom: "",
  mailcow: false,
  idp: false,
  yubikeys: 0,
})).value

if (route.query.vm === "1" && step.value === 0) {
  values.vm = true
}

const typedFields = [
  ["email", "email"],
  ["name", "name"],
  ["phone", "tel-national"],
  ["address", "street-address"],
  ["postalCode", "postal-code"],
  ["city", "address-level2"],
] as const

if (import.meta.client && useNuxtApp().isHydrating) {
  for (const [key, name] of typedFields) {
    values[key] = document.querySelector<HTMLInputElement>(`form input[autocomplete="${name}"]`)?.value || values[key]
  }
}

const steps = computed<StepName[]>(() =>
  values.vm
    ? ["details", "services", "vm", "review"]
    : ["details", "services", "review"],
)

const stepName = computed(() => steps.value[step.value]!)

const stepItems = computed<StepItem[]>(() =>
  steps.value.map(name => ({
    name,
    title: $t(`join.${name}`),
    icon: stepIcons[name],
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
  ?? phoneCountries.value[0]!,
)

const phoneItems = computed(() => [phoneCountries.value.map(country => ({
  label: country.name,
  description: country.prefix,
  avatar: country.avatar,
  onSelect: () => {
    values.phonePrefix = country.prefix
  },
}))])

const distros = computed<ChoiceOption<DistroId>[]>(() =>
  distroIds.map(id => ({
    value: id,
    label: $t(`join.distros.${id}`),
    description: $t(`join.distros.${id}_help`),
  })),
)

const loginItems = computed<ChoiceOption<Login>[]>(() => [
  { value: "ssh", label: $t("join.login_ssh"), description: $t("join.login_ssh_help") },
  { value: "password", label: $t("join.login_password"), description: $t("join.login_password_help") },
])

const options = computed<ServiceOption[]>(() => [
  { key: "vm", icon: "i-ph-hard-drives", title: $t("join.vm_name"), help: $t("join.vm_help") },
  { key: "mailcow", icon: "i-ph-envelope-simple", title: $t("join.mailcow_name"), help: $t("join.mailcow_help") },
  { key: "idp", icon: "i-ph-key", title: $t("join.idp_name"), help: $t("join.idp_help") },
])

const yubikeyIds = [0, 1, 2] as const

const yubikeys = computed<ChoiceOption<YubiKeyCount>[]>(() =>
  yubikeyIds.map(id => ({
    value: id,
    label: $t(`join.yubikeys.${id}`),
  })),
)

const review = computed(() => {
  const yes = $t("join.yes")
  const no = $t("join.no")
  const groups = [
    {
      title: $t("join.details"),
      rows: [
        { label: $t("join.name"), value: values.name.trim() },
        { label: $t("join.phone"), value: phoneNumber() },
        { label: $t("join.email"), value: values.email.trim() },
        { label: $t("join.address"), value: values.address.trim() },
        { label: $t("join.postal"), value: values.postalCode.trim() },
        { label: $t("join.city"), value: values.city.trim() },
        { label: $t("join.country"), value: countryName() },
      ],
    },
    {
      title: $t("join.services"),
      rows: [
        ...options.value.map(option => ({ label: option.title, value: values[option.key] ? yes : no })),
        {
          label: $t("join.yubikey"),
          value: values.yubikeys === 0
            ? $t("join.yubikeys.0")
            : `${$t(`join.yubikeys.${values.yubikeys}`)}. ${$t("join.yubikey_help")}`,
        },
      ],
    },
  ]

  if (!values.vm) {
    return groups
  }

  const distro = distros.value.find(item => item.value === values.distro)
  const vm = [
    {
      label: $t("join.distro"),
      value: values.distro === "custom" ? values.distroCustom.trim() : (distro?.label ?? ""),
    },
    { label: $t("join.username"), value: values.username.trim() },
    {
      label: $t("join.login"),
      value: values.login === "password" ? $t("join.login_password") : $t("join.login_ssh"),
    },
  ]

  if (values.login !== "password") {
    vm.push({ label: $t("join.ssh"), value: values.sshKey.trim() })
  }

  groups.push({ title: $t("join.vm_name"), rows: vm })
  return groups
})

onMounted(async () => {
  await import("altcha")
  await import("altcha/i18n/all")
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

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
}

async function showStep() {
  await nextTick()
  const form = formRef.value

  const wide = window.matchMedia("(min-width: 64rem)").matches
  const anchor = wide ? form : stepsRef.value?.$el as HTMLElement | undefined

  if (anchor && anchor.getBoundingClientRect().top < 64) {
    anchor.scrollIntoView({ block: "start", behavior: scrollBehavior() })
  }

  headingRef.value?.focus({ preventScroll: true })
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

function required(value: string, message: string) {
  return value.trim().length > 0 || message
}

function emailRule(value: string) {
  const email = value.trim()

  if (!email) {
    return $t("join.email_required")
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || $t("join.email_invalid")
}

function phoneRule() {
  if (!values.phonePrefix.trim() || !values.phone.trim()) {
    return $t("join.phone_required")
  }

  return /^\+[1-9]\d{7,14}$/.test(phoneNumber()) || $t("join.phone_invalid")
}

function countryRule(value: string | null) {
  return phoneCountries.value.some(country => country.code === value) || $t("join.country_placeholder")
}

function usernameRule(value: string) {
  const name = value.trim()

  if (!name) {
    return $t("join.username_required")
  }

  return /^[a-z][a-z0-9-]{0,31}$/.test(name) || $t("join.username_hint")
}

function sshRule(value: string) {
  const key = value.trim()

  if (!key) {
    return $t("join.ssh_required")
  }

  if (/private key/i.test(key)) {
    return $t("join.ssh_private")
  }

  return /^(ssh-|ecdsa-sha2-|sk-)/.test(key) || $t("join.ssh_invalid")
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
    check("name", required(values.name, $t("join.name_required")))
    check("phone", phoneRule())
    check("address", required(values.address, $t("join.address_required")))
    check("postalCode", required(values.postalCode, $t("join.postal_required")))
    check("city", required(values.city, $t("join.city_required")))
    check("country", countryRule(values.country))
  }

  if (name === "vm") {
    if (values.distro === "custom") {
      check("distroCustom", required(values.distroCustom, $t("join.distro_custom_required")))
    }

    check("username", usernameRule(values.username))

    if (values.login !== "password") {
      check("sshKey", sshRule(values.sshKey))
    }
  }

  return Object.keys(errors).length === 0
}

async function focusInvalid() {
  await nextTick()
  const invalid = formRef.value?.querySelector<HTMLElement>(".join-error")
  const field = invalid?.querySelector<HTMLElement>("input, textarea")
    ?? invalid?.querySelector<HTMLElement>("button")

  field?.scrollIntoView({ block: "center", behavior: scrollBehavior() })
  field?.focus({ preventScroll: true })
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
    await showStep()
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
  await showStep()
}

function back() {
  failed.value = false
  captchaFailed.value = false
  attempted.value = false
  clearErrors()
  step.value -= 1
  void showStep()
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
        yubikeys: values.yubikeys,
        statutes: true,
        captcha: payload,
      }),
    })

    if (!response.ok) {
      throw new Error(String(response.status))
    }

    done.value = true
    step.value = 0
    clearNuxtState("join")
    await nextTick()
    const notice = doneRef.value?.$el as HTMLElement | undefined
    notice?.scrollIntoView({ block: "center", behavior: scrollBehavior() })
    notice?.focus({ preventScroll: true })
  } catch {
    failed.value = true
    resetCaptcha()
  } finally {
    sending.value = false
  }

  if (failed.value) {
    await nextTick()
    formRef.value?.querySelector<HTMLElement>('button[type="submit"]')?.focus({ preventScroll: true })
  }
}
</script>

<style>
.join-captcha altcha-widget {
  --altcha-border-color: var(--ui-border-accented);
  --altcha-border-radius: var(--ui-radius);
  --altcha-checkbox-border-color: var(--ui-border-accented);
  --altcha-checkbox-outline-color: var(--ui-primary);
  --altcha-color-base: var(--ui-bg);
  --altcha-color-base-content: var(--ui-text);
  --altcha-color-primary: var(--ui-primary);
  --altcha-color-primary-content: var(--ui-text-inverted);
  --altcha-max-width: 100%;
  --altcha-spinner-color: var(--ui-text);
}

.join-captcha .altcha-footer,
.join-captcha .altcha-error {
  font-size: 0.875rem;
}
</style>
