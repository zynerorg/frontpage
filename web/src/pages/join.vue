<template>
  <v-container class="pt-20 pt-md-24 pb-12 pb-md-16">
    <v-sheet class="mx-auto" color="background" max-width="72rem">
      <v-sheet
        class="text-display-small font-weight-bold text-center text-lg-start mx-auto mx-lg-0"
        color="background"
        max-width="100%"
        tag="p"
        width="576"
      >
        {{ t("join.title") }}
      </v-sheet>

      <div class="d-lg-flex align-lg-start ga-lg-12 mt-10">
        <v-sheet
          class="mx-auto mx-lg-0 flex-lg-0-0"
          color="background"
          max-width="100%"
          width="576"
        >
          <p v-if="done" class="text-body-medium text-center">
            {{ t("join.success") }}
          </p>

          <v-form v-else ref="formRef" @submit.prevent="submit">
            <template v-if="step === 0">
              <p class="text-label-medium text-uppercase text-medium-emphasis">
                {{ t("join.form_caption") }}
              </p>

              <p class="text-headline-medium font-weight-bold mt-2 mb-4">
                {{ t("join.form_title") }}
              </p>
            </template>

            <p
              v-else-if="stepName === 'services'"
              class="text-body-medium text-medium-emphasis mb-4"
            >
              {{ t("join.more") }}
            </p>

            <p
              v-else-if="stepName === 'vm'"
              class="text-body-medium text-medium-emphasis mb-4"
            >
              {{ t("join.vm_step") }}
            </p>

            <p v-else class="text-body-medium text-medium-emphasis mb-4">
              {{ t("join.review_step") }}
            </p>

            <v-stepper
              class="bg-transparent mb-6"
              :edit-icon="''"
              editable
              flat
              hide-actions
              mobile-breakpoint="sm"
              :model-value="step + 1"
              non-linear
              @update:model-value="selectStep"
            >
              <v-stepper-header>
                <template v-for="(name, index) in steps" :key="name">
                  <v-divider v-if="index > 0" />

                  <v-stepper-item
                    :color="index <= step ? 'primary' : undefined"
                    :complete="index < step"
                    :ripple="false"
                    :title="t(`join.${name}`)"
                    :value="index + 1"
                  >
                    <template #icon="{ hasCompleted }">
                      <v-icon
                        :icon="hasCompleted ? mdiCheck : stepIcon[name]"
                      />
                    </template>
                  </v-stepper-item>
                </template>
              </v-stepper-header>
            </v-stepper>

            <template v-if="step === 0">
              <v-text-field
                v-model="values.email"
                autocomplete="email"
                class="mb-5"
                hide-details="auto"
                :label="t('join.email')"
                :placeholder="t('join.email_placeholder')"
                :rules="[required, emailRule]"
                type="email"
                variant="outlined"
              />

              <v-text-field
                v-model="values.name"
                autocomplete="name"
                class="mb-5"
                hide-details="auto"
                :label="t('join.name')"
                :placeholder="t('join.name_placeholder')"
                :rules="[required]"
                variant="outlined"
              />

              <v-text-field
                v-model="values.phone"
                autocomplete="tel-national"
                class="mb-5"
                hide-details="auto"
                :label="t('join.phone')"
                :rules="[phoneRule]"
                type="tel"
                variant="outlined"
              >
                <template #prepend-inner>
                  <v-menu :min-width="240">
                    <template #activator="{ props: menuProps }">
                      <v-btn
                        v-bind="menuProps"
                        autocomplete="tel-country-code"
                        class="flex-grow-0 font-weight-regular opacity-100 px-2 text-body-large"
                        :ripple="false"
                        variant="plain"
                      >
                        <span class="d-flex align-center ga-2">
                          <img
                            alt=""
                            class="flex-shrink-0"
                            height="20"
                            :src="flagSrc(phoneCountry.code)"
                            width="20"
                          >
                          {{ phoneCountry.prefix }}
                          <v-icon
                            class="text-medium-emphasis"
                            :icon="mdiMenuDown"
                          />
                        </span>
                      </v-btn>
                    </template>

                    <v-list>
                      <v-list-item
                        v-for="country in phoneCountries"
                        :key="country.code"
                        :active="country.prefix === values.phonePrefix"
                        :ripple="false"
                        @click="values.phonePrefix = country.prefix"
                      >
                        <span class="d-flex align-center ga-3">
                          <img
                            alt=""
                            class="flex-shrink-0"
                            height="20"
                            :src="flagSrc(country.code)"
                            width="20"
                          >
                          <span>{{ country.name }}</span>
                          <span class="text-medium-emphasis">
                            {{ country.prefix }}
                          </span>
                        </span>
                      </v-list-item>
                    </v-list>
                  </v-menu>

                  <v-divider class="align-self-stretch my-2 me-3" vertical />
                </template>
              </v-text-field>

              <v-text-field
                v-model="values.address"
                autocomplete="street-address"
                class="mb-5"
                hide-details="auto"
                :label="t('join.address')"
                :placeholder="t('join.address_placeholder')"
                :rules="[required]"
                variant="outlined"
              />

              <v-row class="ga-5 mb-5">
                <v-col cols="12" sm="5">
                  <v-text-field
                    v-model="values.postalCode"
                    autocomplete="postal-code"
                    hide-details="auto"
                    :label="t('join.postal')"
                    :rules="[required]"
                    variant="outlined"
                  />
                </v-col>

                <v-col cols="12" sm="7">
                  <v-text-field
                    v-model="values.city"
                    autocomplete="address-level2"
                    hide-details="auto"
                    :label="t('join.city')"
                    :rules="[required]"
                    variant="outlined"
                  />
                </v-col>
              </v-row>

              <v-select
                v-model="values.country"
                autocomplete="country"
                class="mb-5"
                hide-details="auto"
                item-title="name"
                item-value="code"
                :items="phoneCountries"
                :label="t('join.country')"
                :rules="[countryRule]"
                variant="outlined"
              >
                <template #selection="{ item }">
                  <span v-if="item.code" class="d-flex align-center ga-2">
                    <img
                      alt=""
                      class="flex-shrink-0"
                      height="20"
                      :src="flagSrc(item.code)"
                      width="20"
                    >
                    {{ item.name }}
                  </span>
                </template>

                <template #item="{ props: itemProps, item }">
                  <v-list-item
                    v-bind="itemProps"
                    :ripple="false"
                    :title="undefined"
                  >
                    <span class="d-flex align-center ga-3">
                      <img
                        alt=""
                        class="flex-shrink-0"
                        height="20"
                        :src="flagSrc(item.code)"
                        width="20"
                      >
                      <span>{{ item.name }}</span>
                    </span>
                  </v-list-item>
                </template>
              </v-select>

              <div class="mt-n2 mb-6 text-body-small text-medium-emphasis">
                {{ t("join.invoice") }}
              </div>
            </template>

            <template v-else-if="stepName === 'services'">
              <v-btn
                v-for="option in options"
                :key="option.key"
                :append-icon="values[option.key] ? mdiCheck : undefined"
                :aria-pressed="values[option.key] ? 'true' : 'false'"
                block
                class="mb-3 py-3 text-none"
                :color="values[option.key] ? 'primary' : undefined"
                height="auto"
                :ripple="false"
                spaced="end"
                type="button"
                :variant="values[option.key] ? 'flat' : 'tonal'"
                @click="toggle(option.key)"
              >
                <span class="flex-grow-1 text-start text-wrap">
                  <span class="d-block text-body-medium font-weight-bold">
                    {{ option.title }}
                  </span>

                  <span
                    class="d-block text-body-medium text-medium-emphasis mt-1"
                  >
                    {{ option.help }}
                  </span>
                </span>
              </v-btn>
            </template>

            <template v-else-if="stepName === 'vm'">
              <v-text-field
                v-model="values.username"
                autocomplete="off"
                class="mb-5"
                hide-details="auto"
                :hint="t('join.username_hint')"
                :label="t('join.username')"
                persistent-hint
                :rules="[usernameRule]"
                variant="outlined"
              />

              <v-select
                v-model="values.distro"
                class="mb-5"
                hide-details="auto"
                item-title="title"
                item-value="value"
                :items="distros"
                :label="t('join.distro')"
                :rules="[distroRule]"
                variant="outlined"
              />

              <v-text-field
                v-if="values.distro === 'custom'"
                v-model="values.distroCustom"
                class="mb-5"
                hide-details="auto"
                :label="t('join.distro_custom')"
                :rules="[required]"
                variant="outlined"
              />

              <v-btn-toggle
                v-model="values.login"
                :aria-label="t('join.login')"
                class="mb-5 w-100"
                color="primary"
                divided
                mandatory
                variant="outlined"
              >
                <v-btn
                  class="text-none flex-grow-1"
                  :ripple="false"
                  :text="t('join.login_ssh')"
                  type="button"
                  value="ssh"
                />

                <v-btn
                  class="text-none flex-grow-1"
                  :ripple="false"
                  :text="t('join.login_password')"
                  type="button"
                  value="password"
                />
              </v-btn-toggle>

              <v-textarea
                v-if="values.login !== 'password'"
                v-model="values.sshKey"
                auto-grow
                class="mb-5"
                hide-details="auto"
                :hint="t('join.ssh_hint')"
                :label="t('join.ssh')"
                persistent-hint
                rows="3"
                :rules="[sshRule]"
                variant="outlined"
              />

              <div v-else class="text-body-medium text-medium-emphasis mt-n3 mb-5">
                {{ t("join.password_notice") }}
              </div>
            </template>

            <template v-else>
              <div
                v-for="(group, index) in review"
                :key="group.title"
                :class="index > 0 ? 'mt-6' : undefined"
              >
                <div class="text-title-small font-weight-bold mb-2">
                  {{ group.title }}
                </div>

                <v-row no-gutters>
                  <v-col
                    v-for="row in group.rows"
                    :key="row.label"
                    class="pe-4 pb-3"
                    :cols="row.cols"
                  >
                    <div class="text-body-small text-medium-emphasis">
                      {{ row.label }}
                    </div>

                    <div class="text-body-medium text-break">
                      {{ row.value }}
                    </div>
                  </v-col>
                </v-row>
              </div>
            </template>

            <div class="text-body-small text-medium-emphasis mt-2">
              {{ t("join.statutes_before") }}
              <a
                href="https://go.zyner.org/stadgar"
                rel="noopener noreferrer"
                target="_blank"
                >{{ t("join.statutes") }}</a>.
            </div>

            <altcha-widget
              v-if="step === steps.length - 1"
              auto="onload"
              challenge="/api/v1/captcha"
              class="d-block mt-6"
              configuration='{"humanInteractionSignature":false}'
              :language="locale"
              @statechange="onCaptchaState"
              @verified="onCaptchaVerified"
            />

            <div class="d-flex align-center mt-6">
              <v-btn
                v-if="step > 0"
                class="text-none"
                :text="t('join.back')"
                variant="text"
                @click="back"
              />

              <v-spacer />

              <v-btn
                v-if="step < steps.length - 1"
                class="text-none"
                color="primary"
                :text="t('join.next')"
                variant="flat"
                @click="next"
              />

              <v-btn
                v-else
                class="text-none"
                color="primary"
                :loading="sending"
                :text="t('join.submit')"
                type="submit"
                variant="flat"
              />
            </div>

            <p
              v-if="failed"
              class="text-body-small text-error text-center mt-2"
            >
              {{ captchaFailed ? t("join.captcha_error") : t("join.error") }}
            </p>
          </v-form>
        </v-sheet>

        <v-sheet
          class="mt-12 mt-lg-0 flex-lg-fill"
          color="background"
          min-width="0"
          tag="aside"
        >
          <p class="text-label-medium text-uppercase text-medium-emphasis">
            {{ t("join.faq_caption") }}
          </p>

          <p class="text-headline-medium font-weight-bold mt-2">
            {{ t("join.faq_title") }}
          </p>

          <div v-for="item in faq" :key="item" class="mt-6">
            <p class="text-title-medium font-weight-bold">
              {{ t(`join.faq.${item}_q`) }}
            </p>

            <v-sheet
              class="text-body-medium text-medium-emphasis mt-1"
              color="background"
              max-width="576"
              tag="p"
            >
              <template v-if="item === 'contact' || item === 'member'">
                {{ t(`join.faq.${item}_a`) }}
                <a href="mailto:ops@zyner.org">ops@zyner.org</a>.
              </template>

              <template v-else>
                {{ t(`join.faq.${item}_a`) }}
              </template>
            </v-sheet>
          </div>
        </v-sheet>
      </div>
    </v-sheet>
  </v-container>
</template>

<script setup lang="ts">
import {
  mdiAccount,
  mdiApps,
  mdiCheck,
  mdiClipboardCheckOutline,
  mdiMenuDown,
  mdiServer,
} from "@mdi/js";
import twemoji from "@twemoji/api";
import { computed, nextTick, reactive, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import "altcha";
import "altcha/i18n/en";
import "altcha/i18n/sv";

function flagSrc(code?: string) {
  if (!code) return "";

  const emoji = [...code.toUpperCase()]
    .map((char) => String.fromCodePoint(0x1f1e6 + char.charCodeAt(0) - 65))
    .join("");

  return `${twemoji.base}svg/${twemoji.convert.toCodePoint(emoji)}.svg`;
}

const { locale, t } = useI18n();
const route = useRoute();
const formRef = ref();
const sending = ref(false);
const done = ref(false);
const failed = ref(false);
const captchaFailed = ref(false);
const captcha = ref("");
const step = ref(0);

const faq = [
  "cost",
  "who",
  "included",
  "address",
  "member",
  "contact",
] as const;

const distroIds = ["debian13", "custom"] as const;

const distros = computed(() =>
  distroIds.map((id) => ({
    value: id,
    title: t(`join.distros.${id}`),
  })),
);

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
  login: "ssh" as "ssh" | "password",
  sshKey: "",
  distro: "",
  distroCustom: "",
  mailcow: false,
  idp: false,
});

const stepIcon: Record<string, string> = {
  details: mdiAccount,
  services: mdiApps,
  vm: mdiServer,
  review: mdiClipboardCheckOutline,
};

const steps = computed(() =>
  values.vm
    ? ["details", "services", "vm", "review"]
    : ["details", "services", "review"],
);

const stepName = computed(() => steps.value[step.value]);

const phoneCountries = computed(() => [
  { code: "SE", prefix: "+46", name: t("join.phone_se") },
  { code: "NO", prefix: "+47", name: t("join.phone_no") },
  { code: "FI", prefix: "+358", name: t("join.phone_fi") },
  { code: "DK", prefix: "+45", name: t("join.phone_dk") },
  { code: "US", prefix: "+1", name: t("join.phone_us") },
]);

const phoneCountry = computed(
  () =>
    phoneCountries.value.find((country) => country.prefix === values.phonePrefix) ??
    phoneCountries.value[0],
);

const options = computed(() => [
  { key: "vm" as const, title: t("join.vm"), help: t("join.vm_help") },
  { key: "mailcow" as const, title: "Mailcow", help: t("join.mailcow_help") },
  { key: "idp" as const, title: t("join.idp"), help: t("join.idp_help") },
]);

const review = computed(() => {
  const yes = t("join.yes");
  const no = t("join.no");
  const groups = [
    {
      title: t("join.details"),
      rows: [
        { label: t("join.name"), value: values.name.trim(), cols: 6 },
        { label: t("join.phone"), value: phoneNumber(), cols: 6 },
        { label: t("join.email"), value: values.email.trim(), cols: 12 },
        { label: t("join.address"), value: values.address.trim(), cols: 12 },
        { label: t("join.postal"), value: values.postalCode.trim(), cols: 4 },
        { label: t("join.city"), value: values.city.trim(), cols: 4 },
        { label: t("join.country"), value: countryName(), cols: 4 },
      ],
    },
    {
      title: t("join.services"),
      rows: [
        { label: t("join.vm"), value: values.vm ? yes : no, cols: 4 },
        { label: "Mailcow", value: values.mailcow ? yes : no, cols: 4 },
        { label: t("join.idp"), value: values.idp ? yes : no, cols: 4 },
      ],
    },
  ];

  if (!values.vm) {
    return groups;
  }

  const distro = distros.value.find((item) => item.value === values.distro);
  const vm = [
    { label: t("join.username"), value: values.username.trim(), cols: 6 },
    {
      label: t("join.login"),
      value:
        values.login === "password"
          ? t("join.login_password")
          : t("join.login_ssh"),
      cols: 6,
    },
    {
      label: t("join.distro"),
      value:
        values.distro === "custom"
          ? values.distroCustom.trim()
          : (distro?.title ?? ""),
      cols: 12,
    },
  ];

  if (values.login !== "password") {
    vm.splice(2, 0, {
      label: t("join.ssh"),
      value: values.sshKey.trim(),
      cols: 12,
    });
  }

  groups.push({ title: t("join.vm"), rows: vm });

  return groups;
});

function toggle(key: "vm" | "mailcow" | "idp") {
  values[key] = !values[key];
}

watch(
  () => values.vm,
  (on) => {
    if (on) {
      return;
    }

    const last = steps.value.length - 1;

    if (step.value > last) {
      step.value = last;
    }
  },
);

watch(step, () => {
  captcha.value = "";
  captchaFailed.value = false;
});

function nationalDigits(value: string) {
  const trimmed = value.trim();

  if (!/^\d+(?:[ -]\d+)*$/.test(trimmed)) {
    return "";
  }

  return trimmed.replace(/[ -]/g, "").replace(/^0/, "");
}

function phoneNumber() {
  const digits = nationalDigits(values.phone);

  if (!digits) {
    return "";
  }

  return `${values.phonePrefix}${digits}`;
}

function phoneRule() {
  if (!values.phonePrefix.trim() || !values.phone.trim()) {
    return t("join.required");
  }

  return /^\+[1-9]\d{7,14}$/.test(phoneNumber()) || t("join.phone_invalid");
}

function countryName() {
  return (
    phoneCountries.value.find((country) => country.code === values.country)?.name ??
    ""
  );
}

function countryRule(value: string | null) {
  return (
    phoneCountries.value.some((country) => country.code === value) ||
    t("join.required")
  );
}

function required(value: string) {
  return String(value ?? "").trim().length > 0 || t("join.required");
}

function emailRule(value: string) {
  return (
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim()) ||
    t("join.email_invalid")
  );
}

function usernameRule(value: string) {
  const name = String(value ?? "").trim();

  if (!name) {
    return t("join.required");
  }

  return /^[a-z][a-z0-9-]{0,31}$/.test(name) || t("join.username_invalid");
}

function sshRule(value: string) {
  const key = String(value ?? "").trim();

  if (!key) {
    return t("join.required");
  }

  if (/private key/i.test(key) || !/^(ssh-|ecdsa-sha2-|sk-)/.test(key)) {
    return t("join.ssh_invalid");
  }

  return true;
}

function distroRule(value: string) {
  return (
    distroIds.includes(value as (typeof distroIds)[number]) ||
    t("join.required")
  );
}

function formElement() {
  const el = formRef.value?.$el;
  return el instanceof Element ? el : null;
}

async function focusInvalid() {
  await nextTick();
  const field = formElement()?.querySelector<HTMLElement>(
    ".v-input--error input, .v-input--error textarea",
  );

  field?.scrollIntoView({ block: "center", behavior: "smooth" });
  field?.focus({ preventScroll: true });
}

function selectStep(value: unknown) {
  const index = Number(value) - 1;

  if (!Number.isInteger(index)) {
    return;
  }

  void go(index);
}

async function go(index: number) {
  if (index === step.value) {
    return;
  }

  failed.value = false;

  if (index < step.value) {
    step.value = index;
    return;
  }

  const result = await formRef.value?.validate();

  if (!result?.valid) {
    await focusInvalid();
    return;
  }

  step.value = Math.min(index, step.value + 1);
  await nextTick();
  formElement()?.querySelector<HTMLElement>("input, textarea")?.focus();
}

function onCaptchaVerified(event: Event) {
  const detail = (event as CustomEvent<{ payload?: string }>).detail;
  captcha.value = detail?.payload ?? "";

  if (captchaFailed.value) {
    captchaFailed.value = false;
    failed.value = false;
  }
}

function onCaptchaState(event: Event) {
  const state = (event as CustomEvent<{ state?: string }>).detail?.state;

  if (state !== "verified") {
    captcha.value = "";
  }
}

function captchaPayload() {
  if (captcha.value) {
    return captcha.value;
  }

  const input = formElement()?.querySelector<HTMLInputElement>(
    'input[name="altcha"]',
  );

  return input?.value ?? "";
}

function resetCaptcha() {
  captcha.value = "";
  const widget = formElement()?.querySelector<
    HTMLElement & { verify?: () => Promise<unknown> }
  >("altcha-widget");

  void widget?.verify?.();
}

function back() {
  failed.value = false;
  captchaFailed.value = false;
  step.value -= 1;
}

async function next() {
  await go(step.value + 1);
}

async function submit() {
  failed.value = false;
  captchaFailed.value = false;

  if (step.value < steps.value.length - 1) {
    await next();
    return;
  }

  const result = await formRef.value?.validate();

  if (!result?.valid) {
    await focusInvalid();
    return;
  }

  const payload = captchaPayload();

  if (!payload) {
    failed.value = true;
    captchaFailed.value = true;
    return;
  }

  sending.value = true;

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
              ...(values.login === "password"
                ? {}
                : { sshKey: values.sshKey.trim() }),
              distro: values.distro,
              ...(values.distro === "custom"
                ? { distroCustom: values.distroCustom.trim() }
                : {}),
            }
          : null,
        mailcow: values.mailcow,
        idp: values.idp,
        statutes: true,
        captcha: payload,
      }),
    });

    if (!response.ok) {
      const problem = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (problem?.error === "captcha is invalid") {
        captchaFailed.value = true;
        resetCaptcha();
      }

      throw new Error(String(response.status));
    }

    done.value = true;
  } catch {
    failed.value = true;
  } finally {
    sending.value = false;
  }
}
</script>
