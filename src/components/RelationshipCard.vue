<template>
  <div data-user-content class="border-t border-ink-200 pt-5 first:border-t-0 first:pt-0">
    <template v-if="!isEditing">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div class="min-w-0">
          <h3 class="font-display text-xl leading-tight text-ink-900">{{ entry.partnerName }}</h3>
          <p v-if="dateRange" class="mt-1 text-sm text-ink-500">{{ dateRange }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-1">
          <BaseButton
            ref="editButton"
            variant="text"
            size="sm"
            :aria-label="`${$t('common.edit')} ${entry.partnerName}`"
            @click="startEditing"
          >
            {{ $t('common.edit') }}
          </BaseButton>
          <BaseButton
            variant="quiet"
            size="sm"
            data-remove="relationship"
            :aria-label="`${$t('relationships.remove')} ${entry.partnerName}`"
            @click="$emit('remove')"
          >
            {{ $t('relationships.remove') }}
          </BaseButton>
        </div>
      </div>

      <div
        v-if="entry.duration || entry.reason"
        class="mt-4 grid gap-4 border-t border-ink-100 pt-3 sm:grid-cols-3"
      >
        <div v-if="entry.duration">
          <p class="text-xs font-semibold text-ink-500">{{ $t('relationships.durationLabelInput') }}</p>
          <p class="mt-0.5 text-sm text-ink-800">{{ entry.duration }}</p>
        </div>
        <div v-if="entry.reason" :class="entry.duration ? 'sm:col-span-2' : 'sm:col-span-3'">
          <p class="text-xs font-semibold text-ink-500">{{ $t('relationships.reasonLabelInput') }}</p>
          <p class="mt-0.5 text-sm text-ink-800">{{ entry.reason }}</p>
        </div>
      </div>
    </template>

    <div v-else class="grid gap-3">
      <div class="grid gap-3 sm:grid-cols-2">
        <BaseInput
          ref="nameInput"
          v-model="draft.partnerName"
          autocapitalize="words"
          :error="attempted && !draft.partnerName.trim() ? $t('common.required') : ''"
          :label="$t('relationships.partnerNameLabel')"
          :placeholder="$t('relationships.partnerNamePlaceholder')"
          :grid="false"
          tone="draft"
          required
          sanitize
          :maxlength="40"
          @enter="save"
        />
        <BaseInput
          v-model="draft.startDate"
          :label="$t('relationships.periodLabel')"
          :placeholder="$t('relationships.periodPlaceholder')"
          :hint="$t('relationships.periodHint')"
          :grid="false"
          tone="draft"
          sanitize
          :maxlength="40"
          @enter="save"
        />
      </div>
      <div class="grid gap-3 sm:grid-cols-2">
        <BaseInput
          v-model="draft.duration"
          :label="$t('relationships.durationLabelInput')"
          :placeholder="$t('relationships.durationPlaceholder')"
          :grid="false"
          tone="draft"
          sanitize
          :maxlength="40"
          @enter="save"
        />
        <BaseInput
          v-model="draft.reason"
          :label="$t('relationships.reasonLabelInput')"
          :placeholder="$t('relationships.reasonPlaceholder')"
          :grid="false"
          tone="draft"
          sanitize
          :maxlength="100"
          @enter="save"
        />
      </div>
      <div class="mt-1 flex flex-wrap items-center gap-2">
        <BaseButton variant="secondary" @click="save">{{ $t('common.save') }}</BaseButton>
        <BaseButton variant="quiet" @click="cancel">{{ $t('common.cancel') }}</BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue';
import { useTranslation } from 'i18next-vue';
import type { RelationshipDraft, RelationshipEntry } from '../types';
import { formatDateRange } from '../utils/dates';
import BaseButton from './ui/BaseButton.vue';
import BaseInput from './ui/BaseInput.vue';

const props = defineProps<{
  entry: RelationshipEntry;
}>();

const emit = defineEmits<{
  remove: [];
  update: [draft: RelationshipDraft];
}>();

const { i18next } = useTranslation();
const isEditing = ref(false);
const attempted = ref(false);
const nameInput = ref<{ focus: () => void } | null>(null);
const editButton = ref<{ $el: HTMLElement } | null>(null);

const stopEditing = async (): Promise<void> => {
  isEditing.value = false;
  await nextTick();
  editButton.value?.$el.focus();
};
let originalPeriod = '';
const dateRange = computed(() => formatDateRange(props.entry.startDate, props.entry.endDate, i18next.language));

const draft = reactive<RelationshipDraft>({
  partnerName: '',
  startDate: '',
  endDate: '',
  duration: '',
  reason: ''
});

const startEditing = (): void => {
  draft.partnerName = props.entry.partnerName;
  originalPeriod = formatDateRange(props.entry.startDate, props.entry.endDate, i18next.language);
  draft.startDate = originalPeriod;
  draft.endDate = '';
  draft.duration = props.entry.duration;
  draft.reason = props.entry.reason;
  isEditing.value = true;
  void nextTick(() => nameInput.value?.focus());
};

const save = (): void => {
  if (!draft.partnerName.trim()) {
    attempted.value = true;
    nameInput.value?.focus();
    return;
  }
  attempted.value = false;
  const periodUnchanged = draft.startDate === originalPeriod;
  emit('update', {
    ...draft,
    startDate: periodUnchanged ? props.entry.startDate : draft.startDate,
    endDate: periodUnchanged ? props.entry.endDate : ''
  });
  void stopEditing();
};

const cancel = (): void => {
  attempted.value = false;
  void stopEditing();
};
</script>
