<template>
  <header class="screen-only border-b border-ink-200/80 pb-8">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <a href="#" class="inline-flex min-h-11 items-center gap-2.5 font-display text-xl font-semibold text-ink-900">
        <svg viewBox="0 0 24 24" class="h-6 w-6 text-brand-600" fill="none" aria-hidden="true">
          <path
            d="M12 20.25s-7.5-4.35-7.5-10.05A4.2 4.2 0 0 1 12 7.5a4.2 4.2 0 0 1 7.5 2.7c0 5.7-7.5 10.05-7.5 10.05Z"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linejoin="round"
          />
        </svg>
        <span>{{ $t('app.brand') }}</span>
      </a>
      <div class="flex flex-wrap items-center gap-3">
        <span
          class="hidden items-center gap-2 text-xs font-medium text-ink-600 sm:inline-flex"
          :role="saveStatus === 'error' ? 'status' : undefined"
          :aria-live="saveStatus === 'error' ? 'assertive' : 'off'"
        >
          <span :class="statusDotClass" class="h-1.5 w-1.5 rounded-full" aria-hidden="true"></span>
          <span>{{ saveLabel }}</span>
          <button
            v-if="saveStatus === 'error'"
            type="button"
            class="min-h-11 px-2 text-xs font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
            @click="$emit('retry-save')"
          >
            {{ $t('save.retry') }}
          </button>
        </span>
        <LanguageSwitcher />
      </div>
    </div>

    <div
      class="mt-1 flex items-center gap-2 text-xs font-medium text-ink-600 sm:hidden"
      :role="saveStatus === 'error' ? 'status' : undefined"
      :aria-live="saveStatus === 'error' ? 'assertive' : 'off'"
    >
      <span :class="statusDotClass" class="h-1.5 w-1.5 rounded-full" aria-hidden="true"></span>
      <span>{{ saveLabel }}</span>
      <button
        v-if="saveStatus === 'error'"
        type="button"
        class="min-h-11 px-2 text-xs font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
        @click="$emit('retry-save')"
      >
        {{ $t('save.retry') }}
      </button>
    </div>

    <div :class="compact ? 'mt-5 sm:mt-6' : 'mt-6 sm:mt-10'" class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
      <div>
        <h1
          :class="compact ? 'text-[clamp(2.25rem,4vw,3.25rem)]' : 'text-[clamp(2.25rem,7vw,5.5rem)]'"
          class="max-w-[15ch] text-balance font-display leading-[0.92] tracking-[-0.04em] text-ink-900"
        >
          {{ $t('app.title') }}
        </h1>
        <p v-if="!compact" class="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-600 sm:mt-5 sm:text-lg">
          {{ $t('app.subtitle') }}
        </p>
              </div>
      <div :class="compact ? 'max-lg:hidden' : ''" class="flex flex-col items-start gap-2">
        <a
          v-if="!compact"
          href="#form-top"
          class="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-18px_rgba(92,43,38,0.9)] transition hover:bg-brand-700 active:bg-brand-800 lg:hidden"
        >
          {{ $t('app.startCta') }}
        </a>
        <button
          v-if="showExample"
          type="button"
          class="inline-flex min-h-11 items-center text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800 lg:hidden"
          @click="$emit('load-example')"
        >
          {{ $t('onboarding.loadExample') }}
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import LanguageSwitcher from './LanguageSwitcher.vue';

const props = defineProps<{
  saveLabel: string;
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  showExample?: boolean;
  compact?: boolean;
}>();

defineEmits<{
  'retry-save': [];
  'load-example': [];
}>();

const statusDotClass = computed(() => {
  switch (props.saveStatus) {
    case 'saving':
      return 'bg-amber-500';
    case 'saved':
      return 'bg-emerald-600';
    case 'error':
      return 'bg-brand-700';
    default:
      return 'bg-ink-300';
  }
});
</script>
