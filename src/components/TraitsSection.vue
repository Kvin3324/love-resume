<template>
  <Panel :title="$t('traits.title')" :subtitle="$t('traits.subtitle')">
    <template #actions>
      <BaseButton
        v-if="form.personalityTraits.length || form.values.length"
        variant="secondary"
        size="sm"
        @click="$emit('reset')"
      >
        {{ $t('traits.reset') }}
      </BaseButton>
    </template>
    <div class="grid gap-6 sm:grid-cols-2">
      <div>
        <h3 class="font-display text-lg text-ink-900">{{ $t('traits.personality') }}</h3>
        <div class="mt-3 flex items-start gap-2" @focusout="onDraftFocusOut">
          <div class="min-w-0 flex-1">
            <BaseInput
              ref="traitInput"
              data-add="trait"
              v-model="newTrait"
              :error="traitError"
              :label="$t('traits.addTraitLabel')"
              :placeholder="$t('traits.addTraitPlaceholder')"
              :grid="false"
              tone="draft"
              sanitize
              :maxlength="30"
              @enter="submitTrait"
            />
          </div>
          <BaseButton variant="secondary" size="sm" class="mt-7 min-h-12 shrink-0" @click="submitTrait">
            {{ $t('traits.addTraitButton') }}
          </BaseButton>
        </div>
        <div class="mt-4 flex min-h-8 flex-wrap gap-2">
          <Chip
            v-for="trait in form.personalityTraits"
            :key="trait"
            variant="brand"
            removable
            remove-group="trait"
            :remove-label="$t('traits.remove', { value: trait })"
            @remove="$emit('remove-trait', trait)"
          >
            {{ trait }}
          </Chip>
          <span v-if="!form.personalityTraits.length" class="text-sm text-ink-500">
            {{ $t('traits.emptyPersonality') }}
          </span>
        </div>
      </div>
      <div>
        <h3 class="font-display text-lg text-ink-900">{{ $t('traits.values') }}</h3>
        <div class="mt-3 flex items-start gap-2" @focusout="onDraftFocusOut">
          <div class="min-w-0 flex-1">
            <BaseInput
              ref="valueInput"
              data-add="value"
              v-model="newValue"
              :error="valueError"
              :label="$t('traits.addValueLabel')"
              :placeholder="$t('traits.addValuePlaceholder')"
              :grid="false"
              tone="draft"
              sanitize
              :maxlength="30"
              @enter="submitValue"
            />
          </div>
          <BaseButton variant="secondary" size="sm" class="mt-7 min-h-12 shrink-0" @click="submitValue">
            {{ $t('traits.addValueButton') }}
          </BaseButton>
        </div>
        <div class="mt-4 flex min-h-8 flex-wrap gap-2">
          <Chip
            v-for="value in form.values"
            :key="value"
            variant="neutral"
            removable
            remove-group="value"
            :remove-label="$t('traits.remove', { value })"
            @remove="$emit('remove-value', value)"
          >
            {{ value }}
          </Chip>
          <span v-if="!form.values.length" class="text-sm text-ink-500">
            {{ $t('traits.emptyValues') }}
          </span>
        </div>
      </div>
    </div>
  </Panel>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useTranslation } from 'i18next-vue';
import type { LoveResumeForm } from '../types';
import Panel from './ui/Panel.vue';
import BaseButton from './ui/BaseButton.vue';
import BaseInput from './ui/BaseInput.vue';
import Chip from './ui/Chip.vue';

const props = defineProps<{
  form: LoveResumeForm;
}>();

const emit = defineEmits<{
  reset: [];
  'add-trait': [];
  'add-value': [];
  'remove-trait': [trait: string];
  'remove-value': [value: string];
}>();

const newTrait = defineModel<string>('newTrait', { default: '' });
const newValue = defineModel<string>('newValue', { default: '' });

const canAddTrait = computed(() => {
  const value = newTrait.value.trim();
  return Boolean(value) && !props.form.personalityTraits.includes(value);
});

const canAddValue = computed(() => {
  const value = newValue.value.trim();
  return Boolean(value) && !props.form.values.includes(value);
});

const { t } = useTranslation();
const traitAttempted = ref(false);
const valueAttempted = ref(false);
const traitInput = ref<{ focus: () => void } | null>(null);
const valueInput = ref<{ focus: () => void } | null>(null);

const fieldError = (attempted: boolean, raw: string, list: string[]): string => {
  if (!attempted) return '';
  const value = raw.trim();
  if (!value) return t('common.required');
  return list.includes(value) ? t('traits.duplicate') : '';
};

const traitError = computed(() => fieldError(traitAttempted.value, newTrait.value, props.form.personalityTraits));
const valueError = computed(() => fieldError(valueAttempted.value, newValue.value, props.form.values));

const submitTrait = (): void => {
  if (!canAddTrait.value) {
    traitAttempted.value = true;
    traitInput.value?.focus();
    return;
  }
  traitAttempted.value = false;
  emit('add-trait');
};

const submitValue = (): void => {
  if (!canAddValue.value) {
    valueAttempted.value = true;
    valueInput.value?.focus();
    return;
  }
  valueAttempted.value = false;
  emit('add-value');
};

const onDraftFocusOut = (event: FocusEvent): void => {
  const container = event.currentTarget as HTMLElement;
  if (container.contains(event.relatedTarget as Node | null)) return;
  traitAttempted.value = false;
  valueAttempted.value = false;
};
</script>
