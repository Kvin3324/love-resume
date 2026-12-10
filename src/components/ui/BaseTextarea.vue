<template>
  <div class="grid gap-2">
    <label v-if="label" :for="id" class="text-sm font-semibold text-ink-700">
      {{ label }}
      <span v-if="required" class="text-brand-600" aria-hidden="true">*</span>
    </label>
    <div class="grid gap-1.5">
      <textarea
        :id="id"
        ref="textareaEl"
        v-model="rawModel"
        :rows="rows"
        :placeholder="placeholder"
        :required="required"
        :maxlength="maxlength"
        :aria-invalid="Boolean(error) || undefined"
        :aria-describedby="describedBy"
        class="w-full resize-y rounded-3xl border px-4 py-3 text-ink-900 transition placeholder:text-ink-500 hover:border-ink-300 focus:border-ink-700 focus:ring-4 focus:ring-ink-900/10"
        :class="[rows <= 2 ? 'min-h-[5.5rem]' : 'min-h-[140px]', error ? 'border-brand-600 bg-brand-50 shadow-[inset_0_0_0_1px_#a94536]' : 'border-ink-200 bg-[#fffdf9]']"
        @input="scheduleSanitize"
        @blur="sanitizeNow"
      />
      <p v-if="error" :id="hintId" class="flex items-start gap-1.5 text-xs font-semibold text-brand-700"><svg viewBox="0 0 16 16" class="mt-px h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5" /><path d="M8 4.75v3.75" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /><circle cx="8" cy="11" r="0.9" fill="currentColor" /></svg><span>{{ error }}</span></p>
      <p v-else-if="hint" :id="hintId" class="text-pretty text-xs leading-relaxed text-ink-500">{{ hint }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useFieldId } from '../../composables/useFieldId';
import { useProfanitySanitizer } from '../../composables/useProfanitySanitizer';

const props = withDefaults(
  defineProps<{
    label?: string;
    placeholder?: string;
    rows?: number;
    hint?: string;
    error?: string;
    required?: boolean;
    sanitize?: boolean;
    maxlength?: number;
  }>(),
  {
    rows: 4,
    required: false,
    sanitize: false,
    maxlength: undefined
  }
);

const id = useFieldId('textarea');
const hintId = `${id}-hint`;
const describedBy = computed(() => (props.hint || props.error ? hintId : undefined));
const rawModel = defineModel<string>({ default: '' });

const { scheduleSanitize, sanitizeNow } = useProfanitySanitizer(rawModel, {
  enabled: () => props.sanitize
});

const textareaEl = ref<HTMLTextAreaElement | null>(null);
const focus = (): void => textareaEl.value?.focus();
defineExpose({ focus });
</script>
