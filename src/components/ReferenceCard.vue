<template>
  <div data-user-content class="border-t border-ink-200 pt-5 first:border-t-0 first:pt-0">
    <template v-if="!isEditing">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div class="min-w-0">
          <h3 class="font-display text-xl leading-tight text-ink-900">{{ entry.name }}</h3>
          <p v-if="entry.relation" class="mt-1 text-sm text-ink-500">{{ entry.relation }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-1">
          <BaseButton
            ref="editButton"
            variant="text"
            size="sm"
            :aria-label="`${$t('common.edit')} ${entry.name}`"
            @click="startEditing"
          >
            {{ $t('common.edit') }}
          </BaseButton>
          <BaseButton
            variant="quiet"
            size="sm"
            data-remove="reference"
            :aria-label="`${$t('references.remove')} ${entry.name}`"
            @click="$emit('remove')"
          >
            {{ $t('references.remove') }}
          </BaseButton>
        </div>
      </div>

      <blockquote class="mt-3 border-l border-brand-300 pl-4 text-ink-700">
        <p class="font-display text-lg leading-relaxed">“{{ entry.quote }}”</p>
      </blockquote>
    </template>

    <div v-else class="grid gap-3">
      <div class="grid gap-3 sm:grid-cols-2">
        <BaseInput
          ref="nameInput"
          v-model="draft.name"
          autocapitalize="words"
          :error="attempted && !draft.name.trim() ? $t('common.required') : ''"
          :label="$t('references.nameLabel')"
          :placeholder="$t('references.namePlaceholder')"
          :grid="false"
          tone="draft"
          required
          sanitize
          :maxlength="40"
          @enter="save"
        />
        <BaseInput
          v-model="draft.relation"
          :label="$t('references.relationLabel')"
          :placeholder="$t('references.relationPlaceholder')"
          :grid="false"
          tone="draft"
          sanitize
          :maxlength="60"
          @enter="save"
        />
      </div>
      <BaseTextarea
        ref="quoteInput"
        v-model="draft.quote"
        :rows="2"
        :error="attempted && !draft.quote.trim() ? $t('common.required') : ''"
        :label="$t('references.quoteLabel')"
        :placeholder="$t('references.quotePlaceholder')"
        :hint="$t('references.quoteHint')"
        required
        sanitize
        :maxlength="180"
      />
      <div class="mt-1 flex flex-wrap items-center gap-2">
        <BaseButton variant="secondary" @click="save">{{ $t('common.save') }}</BaseButton>
        <BaseButton variant="quiet" @click="cancel">{{ $t('common.cancel') }}</BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue';
import type { ReferenceDraft, ReferenceEntry } from '../types';
import BaseButton from './ui/BaseButton.vue';
import BaseInput from './ui/BaseInput.vue';
import BaseTextarea from './ui/BaseTextarea.vue';

const props = defineProps<{
  entry: ReferenceEntry;
}>();

const emit = defineEmits<{
  remove: [];
  update: [draft: ReferenceDraft];
}>();

const isEditing = ref(false);
const attempted = ref(false);
const nameInput = ref<{ focus: () => void } | null>(null);
const quoteInput = ref<{ focus: () => void } | null>(null);
const editButton = ref<{ $el: HTMLElement } | null>(null);

const stopEditing = async (): Promise<void> => {
  isEditing.value = false;
  await nextTick();
  editButton.value?.$el.focus();
};

const draft = reactive<ReferenceDraft>({
  name: '',
  relation: '',
  quote: '',
  type: 'fun'
});

const startEditing = (): void => {
  draft.name = props.entry.name;
  draft.relation = props.entry.relation;
  draft.quote = props.entry.quote;
  draft.type = props.entry.type;
  isEditing.value = true;
  void nextTick(() => nameInput.value?.focus());
};

const save = (): void => {
  if (!draft.name.trim() || !draft.quote.trim()) {
    attempted.value = true;
    (draft.name.trim() ? quoteInput : nameInput).value?.focus();
    return;
  }
  attempted.value = false;
  emit('update', { ...draft });
  void stopEditing();
};

const cancel = (): void => {
  attempted.value = false;
  void stopEditing();
};
</script>
