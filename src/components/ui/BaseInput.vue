<template>
  <div class="grid content-start gap-2" :class="grid ? 'sm:grid-cols-[10rem_1fr] sm:items-start' : ''">
    <label v-if="label" :for="id" class="text-sm font-semibold text-ink-700">
      {{ label }}
      <span v-if="required" class="text-brand-600" aria-hidden="true">*</span>
    </label>
    <div class="grid gap-1.5">
      <input
        :id="id"
        ref="inputEl"
        v-model="rawModel"
        :type="type"
        :placeholder="placeholder"
        :required="required"
        :maxlength="maxlength"
        :autocomplete="autocomplete"
        :autocapitalize="autocapitalize"
        :enterkeyhint="enterHint"
        :aria-invalid="Boolean(error) || undefined"
        :aria-describedby="describedBy"
        :aria-label="!label ? placeholder : undefined"
        class="min-h-12 w-full rounded-2xl border px-4 py-3 text-ink-900 transition placeholder:text-ink-500 hover:border-ink-300 focus:border-ink-700 focus:ring-4 focus:ring-ink-900/10"
        :class="
          error
            ? 'border-brand-600 bg-brand-50 shadow-[inset_0_0_0_1px_#a94536]'
            : tone === 'draft'
              ? 'border-ink-200 bg-white'
              : 'border-ink-200 bg-[#fffdf9]'
        "
        @input="scheduleSanitize"
        @blur="sanitizeNow"
        @keyup.enter="handleEnter"
      />
      <p v-if="error" :id="hintId" class="flex items-start gap-1.5 text-xs font-semibold text-brand-700"><svg viewBox="0 0 16 16" class="mt-px h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.5" /><path d="M8 4.75v3.75" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /><circle cx="8" cy="11" r="0.9" fill="currentColor" /></svg><span>{{ error }}</span></p>
      <p v-else-if="hint" :id="hintId" class="text-pretty text-xs leading-relaxed text-ink-500">{{ hint }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, ref } from 'vue';
import { useFieldId } from '../../composables/useFieldId';
import { useProfanitySanitizer } from '../../composables/useProfanitySanitizer';

const props = withDefaults(
  defineProps<{
    label?: string;
    placeholder?: string;
    type?: string;
    grid?: boolean;
    tone?: 'default' | 'draft';
    hint?: string;
    error?: string;
    required?: boolean;
    sanitize?: boolean;
    maxlength?: number;
    autocomplete?: string;
    autocapitalize?: string;
  }>(),
  {
    type: 'text',
    grid: true,
    tone: 'default',
    required: false,
    sanitize: false,
    maxlength: undefined,
    autocomplete: 'off',
    autocapitalize: undefined
  }
);

const emit = defineEmits<{ enter: [event: KeyboardEvent] }>();

const id = useFieldId('input');
const hintId = `${id}-hint`;
const describedBy = computed(() => (props.hint || props.error ? hintId : undefined));
const rawModel = defineModel<string>({ default: '' });

const { scheduleSanitize, sanitizeNow } = useProfanitySanitizer(rawModel, {
  enabled: () => props.sanitize
});

const enterHint = getCurrentInstance()?.vnode.props?.onEnter ? 'enter' : 'next';

const inputEl = ref<HTMLInputElement | null>(null);
defineExpose({ focus: (): void => inputEl.value?.focus() });

const handleEnter = (event: KeyboardEvent): void => {
  sanitizeNow();
  emit('enter', event);
};
</script>
