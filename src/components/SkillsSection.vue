<template>
  <Panel :title="$t('skills.title')" :subtitle="$t('skills.subtitle')">
    <div v-if="skills.length" class="space-y-4">
      <div
        v-for="(skill, index) in skills"
        :key="skill.id"
        class="grid gap-3 border-t border-ink-200 pt-4 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center"
      >
        <label class="group relative -mx-2 flex min-w-0 items-center">
          <span class="sr-only">{{ $t('skills.nameLabel') }} {{ index + 1 }}</span>
          <input
            :value="skill.name"
            type="text"
            maxlength="40"
            autocomplete="off"
            enterkeyhint="done"
            :title="$t('skills.renameHint')"
            class="min-h-11 w-full min-w-0 rounded-xl border border-ink-200/60 bg-white/40 py-2 pl-2 pr-8 font-semibold text-ink-800 transition hover:border-ink-300 focus:border-ink-700 focus:bg-white focus:ring-4 focus:ring-ink-900/10"
            @change="renameSkill(skill, $event)"
            @keydown.enter="($event.target as HTMLInputElement).blur()"
          />
          <svg viewBox="0 0 16 16" class="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-ink-400 group-focus-within:hidden" fill="none" aria-hidden="true">
            <path d="m10.5 3.5 2 2L6 12l-2.5.5L4 10l6.5-6.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
          </svg>
        </label>
        <div class="flex min-w-0 flex-wrap items-center gap-3">
          <input
            v-model.number="skill.level"
            type="range"
            min="0"
            max="10"
            class="h-11 min-w-0 flex-1 accent-brand-600 sm:w-36 sm:flex-none"
            :aria-label="$t('skills.levelLabel', { name: skill.name })"
            :aria-valuetext="$t('skills.levelValue', { value: skill.level })"
          />
          <output class="w-10 shrink-0 text-right text-sm tabular-nums text-ink-500">
            {{ $t('skills.levelValue', { value: skill.level }) }}
          </output>
          <BaseButton
            variant="quiet"
            size="sm"
            data-remove="skill"
            :aria-label="`${$t('skills.remove')} ${skill.name}`"
            class="shrink-0"
            @click="$emit('remove', skill.id)"
          >
            {{ $t('skills.remove') }}
          </BaseButton>
        </div>
      </div>
    </div>
    <p v-else class="text-sm text-ink-500">{{ $t('skills.empty') }}</p>

    <div v-if="showDraft" class="mt-6 border-t border-ink-200 pt-6" @focusout="onDraftFocusOut">
      <div>
        <p class="text-sm leading-relaxed text-ink-500">{{ $t('skills.draftHint') }}</p>
      </div>
      <div class="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
        <BaseInput
          ref="nameInput"
          v-model="draft.name"
          :label="$t('skills.nameLabel')"
          :error="attempted && !draft.name.trim() ? $t('common.required') : ''"
          :placeholder="$t('skills.namePlaceholder')"
          :grid="false"
          tone="draft"
          sanitize
          :maxlength="40"
          @enter="submit"
        />
        <div class="pt-0.5">
          <div class="flex items-center justify-between gap-3">
            <label :for="rangeId" class="shrink-0 text-sm font-semibold text-ink-700">
              {{ draft.name ? $t('skills.levelLabel', { name: draft.name }) : $t('skills.levelLabelEmpty') }}
            </label>
            <output class="w-10 shrink-0 text-right text-sm tabular-nums text-ink-600">
              {{ $t('skills.levelValue', { value: draft.level }) }}
            </output>
          </div>
          <input
            :id="rangeId"
            v-model.number="draft.level"
            type="range"
            min="0"
            max="10"
            class="mt-1 h-11 w-full accent-brand-600 sm:w-32"
            :aria-valuetext="$t('skills.levelValue', { value: draft.level })"
          />
        </div>
      </div>
      <div class="mt-4">
        <div class="flex flex-wrap items-center gap-2">
          <BaseButton variant="secondary" @click="submit">{{ $t('skills.add') }}</BaseButton>
          <BaseButton variant="quiet" @click="closeDraft">{{ $t('common.cancel') }}</BaseButton>
        </div>
      </div>
    </div>
    <BaseButton v-else ref="addAnotherButton" data-add="skill" variant="secondary" class="mt-5" @click="openDraft">+ {{ $t('skills.addAnother') }}</BaseButton>
  </Panel>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { useFieldId } from '../composables/useFieldId';
import type { SkillEntry } from '../types';
import { censorText } from '../utils/profanityFilter';
import Panel from './ui/Panel.vue';
import BaseButton from './ui/BaseButton.vue';
import BaseInput from './ui/BaseInput.vue';

const props = defineProps<{
  skills: SkillEntry[];
  draft: Pick<SkillEntry, 'name' | 'level'>;
}>();

const emit = defineEmits<{
  add: [];
  remove: [id: string];
}>();

const rangeId = useFieldId('skill-level');

const renameSkill = (skill: SkillEntry, event: Event): void => {
  const input = event.target as HTMLInputElement;
  const next = censorText(input.value.trim());
  if (next) skill.name = next;
  input.value = skill.name;
};
const canAdd = computed(() => Boolean(props.draft.name.trim()));
const attempted = ref(false);
const nameInput = ref<{ focus: () => void } | null>(null);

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
let userAdded = false;
watch(
  () => props.skills.length,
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
