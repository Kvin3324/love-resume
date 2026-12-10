<template>
  <fieldset id="confidentialite" class="scroll-mt-20">
    <legend class="text-sm font-semibold text-ink-700">{{ $t('profile.privacyLabel') }}</legend>
    <div class="mt-2 grid gap-2 sm:grid-cols-3">
      <label
        v-for="item in legend"
        :key="item.value"
        class="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink-800"
        :class="item.value === model ? 'border-brand-600 bg-brand-50 text-ink-900' : 'border-ink-200 bg-[#fffdf9] text-ink-700 hover:border-ink-300'"
      >
        <input v-model="model" type="radio" name="privacy" :value="item.value" class="h-4 w-4 shrink-0 accent-brand-600 focus-visible:outline-none" />
        {{ item.label }}
      </label>
    </div>
    <p class="mt-2 text-pretty text-sm leading-relaxed text-ink-600" aria-live="polite">{{ active.description }}</p>
  </fieldset>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useTranslation } from 'i18next-vue';
import type { PrivacyLevel } from '../types';

const model = defineModel<PrivacyLevel>({ required: true });

const { t } = useTranslation();

const legend = computed<
  { value: PrivacyLevel; label: string; description: string }[]
>(() => [
  {
    value: 'public',
    label: t('privacy.public'),
    description: t('privacyLegend.publicDescription')
  },
  {
    value: 'semi-private',
    label: t('privacy.semiPrivate'),
    description: t('privacyLegend.semiPrivateDescription')
  },
  {
    value: 'private',
    label: t('privacy.private'),
    description: t('privacyLegend.privateDescription')
  }
]);

const active = computed(() => legend.value.find((item) => item.value === model.value) ?? legend.value[0]);
</script>
