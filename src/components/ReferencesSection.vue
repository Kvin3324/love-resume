<template>
  <Panel :title="$t('references.title')" :subtitle="$t('references.subtitle')">
    <div v-if="references.length" class="space-y-4">
      <ReferenceCard
        v-for="refEntry in references"
        :key="refEntry.id"
        :entry="refEntry"
        @remove="$emit('remove', refEntry.id)"
        @update="$emit('update', refEntry.id, $event)"
      />
    </div>
    <p v-else class="text-sm text-ink-500">{{ $t('references.empty') }}</p>

    <div v-if="showDraft" class="mt-6 border-t border-ink-200 pt-6" @focusout="onDraftFocusOut">
      <div>
        <p class="text-pretty text-sm leading-relaxed text-ink-500">{{ $t('references.draftHint') }} {{ $t('app.disclaimer') }}</p>
      </div>
      <div class="mt-4 grid gap-3 sm:grid-cols-2">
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
          @enter="submit"
        />
        <BaseInput
          v-model="draft.relation"
          :label="$t('references.relationLabel')"
          :placeholder="$t('references.relationPlaceholder')"
          :grid="false"
          tone="draft"
          sanitize
          :maxlength="60"
          @enter="submit"
        />
      </div>
      <BaseTextarea
        ref="quoteInput"
        v-model="draft.quote"
        class="mt-3"
        :rows="2"
        :error="attempted && !draft.quote.trim() ? $t('common.required') : ''"
        :label="$t('references.quoteLabel')"
        :placeholder="$t('references.quotePlaceholder')"
        :hint="$t('references.quoteHint')"
        required
        sanitize
        :maxlength="180"
      />
      <div class="mt-4">
        <div class="flex flex-wrap items-center gap-2">
          <BaseButton variant="secondary" @click="submit">{{ $t('references.add') }}</BaseButton>
          <BaseButton variant="quiet" @click="closeDraft">{{ $t('common.cancel') }}</BaseButton>
        </div>
      </div>
    </div>

    <BaseButton v-else ref="addAnotherButton" data-add="reference" variant="secondary" class="mt-5" @click="openDraft">+ {{ $t('references.addAnother') }}</BaseButton>
  </Panel>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import type { ReferenceDraft, ReferenceEntry } from '../types';
import Panel from './ui/Panel.vue';
import BaseButton from './ui/BaseButton.vue';
import BaseInput from './ui/BaseInput.vue';
import BaseTextarea from './ui/BaseTextarea.vue';
import ReferenceCard from './ReferenceCard.vue';

const props = defineProps<{
  references: ReferenceEntry[];
  draft: ReferenceDraft;
}>();

const emit = defineEmits<{
  add: [];
  update: [id: string, draft: ReferenceDraft];
  remove: [id: string];
}>();

const canAdd = computed(() => Boolean(props.draft.name.trim() && props.draft.quote.trim()));
const attempted = ref(false);
const nameInput = ref<{ focus: () => void } | null>(null);
const quoteInput = ref<{ focus: () => void } | null>(null);
let userAdded = false;

const submit = (): void => {
  if (!canAdd.value) {
    attempted.value = true;
    (props.draft.name.trim() ? quoteInput : nameInput).value?.focus();
    return;
  }
  attempted.value = false;
  userAdded = true;
  emit('add');
};

const showDraft = ref(false);
const addAnotherButton = ref<{ $el: HTMLElement } | null>(null);
watch(
  () => props.references.length,
  async (next, prev) => {
    if (next <= prev) return;
    showDraft.value = false;
    if (!userAdded) return;
    userAdded = false;
    await nextTick();
    addAnotherButton.value?.$el.focus();
  }
);

const onDraftFocusOut = (event: FocusEvent): void => {
  const container = event.currentTarget as HTMLElement;
  if (container.contains(event.relatedTarget as Node | null)) return;
  attempted.value = false;
};

const openDraft = async (): Promise<void> => {
  showDraft.value = true;
  await nextTick();
  nameInput.value?.focus();
};

const closeDraft = async (): Promise<void> => {
  attempted.value = false;
  showDraft.value = false;
  await nextTick();
  addAnotherButton.value?.$el.focus();
};
</script>
