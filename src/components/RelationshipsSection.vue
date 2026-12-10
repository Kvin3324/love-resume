<template>
  <Panel :title="$t('relationships.title')" :subtitle="$t('relationships.subtitle')">
    <div v-if="relationships.length" class="space-y-4">
      <RelationshipCard
        v-for="entry in relationships"
        :key="entry.id"
        :entry="entry"
        @remove="$emit('remove', entry.id)"
        @update="$emit('update', entry.id, $event)"
      />
    </div>
    <p v-else class="text-sm text-ink-500">{{ $t('relationships.empty') }}</p>

    <div v-if="showDraft" class="mt-6 border-t border-ink-200 pt-6" @focusout="onDraftFocusOut">
      <div>
        <p class="text-pretty text-sm leading-relaxed text-ink-500">{{ $t('relationships.draftHint') }} {{ $t('app.disclaimer') }}</p>
      </div>
      <div class="mt-4 grid gap-3 sm:grid-cols-2">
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
          @enter="submit"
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
          @enter="submit"
        />
      </div>
      <div class="mt-3 grid gap-3 sm:grid-cols-2">
        <BaseInput
          v-model="draft.duration"
          :label="$t('relationships.durationLabelInput')"
          :placeholder="$t('relationships.durationPlaceholder')"
          :grid="false"
          tone="draft"
          sanitize
          :maxlength="40"
          @enter="submit"
        />
        <BaseInput
          v-model="draft.reason"
          :label="$t('relationships.reasonLabelInput')"
          :placeholder="$t('relationships.reasonPlaceholder')"
          :grid="false"
          tone="draft"
          sanitize
          :maxlength="100"
          @enter="submit"
        />
      </div>
      <div class="mt-4">
        <div class="flex flex-wrap items-center gap-2">
          <BaseButton variant="secondary" @click="submit">{{ $t('relationships.add') }}</BaseButton>
          <BaseButton variant="quiet" @click="closeDraft">{{ $t('common.cancel') }}</BaseButton>
        </div>
      </div>
    </div>

    <BaseButton v-else ref="addAnotherButton" data-add="relationship" variant="secondary" class="mt-5" @click="openDraft">+ {{ $t('relationships.addAnother') }}</BaseButton>
  </Panel>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import type { RelationshipDraft, RelationshipEntry } from '../types';
import Panel from './ui/Panel.vue';
import BaseButton from './ui/BaseButton.vue';
import BaseInput from './ui/BaseInput.vue';
import RelationshipCard from './RelationshipCard.vue';

const props = defineProps<{
  relationships: RelationshipEntry[];
  draft: RelationshipDraft;
}>();

const emit = defineEmits<{
  add: [];
  update: [id: string, draft: RelationshipDraft];
  remove: [id: string];
}>();

const canAdd = computed(() => Boolean(props.draft.partnerName.trim()));
const attempted = ref(false);
const nameInput = ref<{ focus: () => void } | null>(null);
let userAdded = false;

const submit = (): void => {
  if (!canAdd.value) {
    attempted.value = true;
    nameInput.value?.focus();
    return;
  }
  attempted.value = false;
  userAdded = true;
  emit('add');
};

const showDraft = ref(false);
const addAnotherButton = ref<{ $el: HTMLElement } | null>(null);
watch(
  () => props.relationships.length,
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
