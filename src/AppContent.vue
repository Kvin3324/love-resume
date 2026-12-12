<template>
  <div class="min-h-dvh">
    <a
      href="#form-top"
      class="screen-only sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
    >
      {{ $t('app.skipToForm') }}
    </a>
    <a
      href="#preview"
      class="screen-only sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
    >
      {{ $t('app.skipToPreview') }}
    </a>

    <div class="screen-only mx-auto w-full max-w-[88rem] pb-[calc(7rem+env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1.5rem,env(safe-area-inset-top))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pb-12 lg:pl-[max(2rem,env(safe-area-inset-left))] lg:pr-[max(2rem,env(safe-area-inset-right))]">
      <AppHeader
        :save-label="saveLabel"
        :save-status="saveStatus"
        :show-example="isFirstRun"
        :compact="hasContent && !isFirstRun"
        @load-example="loadExample"
        @retry-save="retrySave"
      />

      <section
        v-if="isFirstRun"
        class="mt-6 flex max-lg:hidden flex-col gap-4 rounded-[1.75rem] border border-brand-200 bg-brand-50/75 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div class="max-w-2xl">
          <h2 class="text-balance font-display text-2xl leading-tight text-ink-900">{{ $t('onboarding.firstTitle') }}</h2>
          <p class="mt-2 text-sm leading-relaxed text-ink-600">{{ $t('onboarding.firstBody') }}</p>
        </div>
        <BaseButton variant="secondary" class="shrink-0" @click="loadExample">{{ $t('onboarding.loadExample') }}</BaseButton>
      </section>

      <section
        v-else-if="isExample"
        class="mt-6 flex flex-col gap-3 rounded-[1.75rem] border border-ink-200 bg-white/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div class="flex items-start gap-3">
          <span class="mt-0.5 inline-flex shrink-0 items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800">
            {{ $t('onboarding.exampleBadge') }}
          </span>
          <p class="max-w-2xl text-sm leading-relaxed text-ink-600">{{ $t('onboarding.exampleBody') }}</p>
        </div>
      </section>

      <main id="main" class="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)] lg:items-start">
        <div class="min-w-0 space-y-6" :class="{ 'max-lg:hidden': mobileView === 'preview' }">
          <nav
            :aria-label="$t('app.sectionNav')"
            ref="sectionNavEl"
            class="sticky top-0 z-30 -mx-4 flex gap-1.5 overflow-x-auto bg-[#ebd2cb]/95 py-2 pl-4 pr-10 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] sm:-mx-6 sm:pl-6 lg:hidden"
          >
            <a
              v-for="item in sectionNav"
              :key="item.id"
              :href="`#${item.id}`"
              class="inline-flex min-h-11 shrink-0 items-center rounded-full border px-3.5 text-sm font-semibold transition-colors"
              :class="activeSection === item.id ? 'border-ink-900 bg-ink-900 text-paper' : 'border-ink-200 bg-paper text-ink-700'"
              :aria-current="activeSection === item.id ? 'true' : undefined"
            >
              {{ $t(item.label) }}
            </a>
          </nav>

          <ProfileFormSection
            class="scroll-mt-20 lg:!mt-0"
            :form="form"
            :name-error="nameError"
          />

          <TraitsSection
            id="sec-traits"
            class="scroll-mt-20"
            :form="form"
            v-model:new-trait="newTrait"
            v-model:new-value="newValue"
            @reset="resetTraits"
            @add-trait="addTrait"
            @add-value="addValue"
            @remove-trait="removeTrait"
            @remove-value="removeValue"
          />

          <RelationshipsSection
            id="sec-relationships"
            class="scroll-mt-20"
            :relationships="form.relationships"
            :draft="relationshipDraft"
            @add="addRelationship"
            @update="updateRelationship"
            @remove="removeRelationship"
          />

          <ReferencesSection
            id="sec-references"
            class="scroll-mt-20"
            :references="form.references"
            :draft="referenceDraft"
            @add="addReference"
            @update="updateReference"
            @remove="removeReference"
          />

          <SkillsSection
            id="sec-skills"
            class="scroll-mt-20"
            :skills="form.coupleSkills"
            :draft="skillDraft"
            @add="addSkill"
            @remove="removeSkill"
          />

          <div id="local-data" class="rounded-[1.75rem] border border-ink-200 bg-paper/55 p-5">
            <div class="flex items-start gap-3">
              <span class="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                <svg viewBox="0 0 24 24" class="h-[1.15rem] w-[1.15rem]" fill="none" aria-hidden="true">
                  <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.7" />
                  <path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                </svg>
              </span>
              <div>
                <h2 class="font-display text-lg text-ink-900">{{ $t('onboarding.localTitle') }}</h2>
                <p class="mt-1 text-sm leading-relaxed text-ink-600">{{ $t('onboarding.localBody') }}</p>
              </div>
            </div>
            <BaseButton v-if="hasContent" variant="text" size="sm" class="mt-3" @click="handleClearAll">
              {{ $t('onboarding.clearCta') }}
            </BaseButton>
          </div>
        </div>

        <div :class="{ 'max-lg:hidden': mobileView === 'edit' }" class="min-w-0 lg:sticky lg:top-6">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2 pb-4 max-lg:hidden">
            <BaseButton :variant="canExport ? 'primary' : 'outline'" :loading="isExporting" @click="handleExport">
              {{ isExporting ? $t('export.loading') : $t('app.exportCta') }}
            </BaseButton>
            <p class="max-w-[17rem] text-xs leading-relaxed text-ink-600">
              {{ canExport ? $t('app.exportHint') : $t('export.nameRequired') }}
            </p>
          </div>
        <aside class="aside-scroll min-w-0 space-y-6 lg:max-h-[calc(100dvh-7.5rem)] lg:overflow-y-auto lg:overscroll-contain lg:pb-12 lg:[mask-image:linear-gradient(to_bottom,#000_calc(100%-3rem),transparent)]">

          <ResumePreview
            :form="form"
            :privacy-label="privacyLabel"
            :privacy-notice="privacyNotice"
            :relationships="visibleRelationships"
            :references="visibleReferences"
          />
        </aside>
        </div>
      </main>


      <footer class="mt-10 border-t border-ink-200 pt-6 text-sm text-ink-600">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <p class="font-display text-lg text-ink-900">{{ $t('app.brand') }} · {{ $t('app.brandTagline') }}</p>
          <p class="text-xs">{{ $t('footer.rights') }}</p>
        </div>
        <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs leading-relaxed">
          <a href="#local-data" class="inline-flex min-h-11 min-w-11 items-center font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800">
            {{ $t('footer.privacyTitle') }}
          </a>
          <span>{{ $t('footer.analytics') }}</span>
        </div>
        <nav :aria-label="$t('footer.guides')" class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <span aria-hidden="true">{{ $t('footer.guides') }}</span>
          <a
            v-for="guide in guides"
            :key="guide.slug"
            :href="guide.path"
            class="inline-flex min-h-11 min-w-11 items-center font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
          >
            {{ guide.label }}
          </a>
        </nav>
      </footer>
    </div>

    <div
      v-show="!fieldFocused"
      class="screen-only fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-ink-200 bg-[#fffdf9] pb-[calc(0.75rem+env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-3 shadow-[0_-12px_35px_-28px_rgba(72,45,34,0.7)] lg:hidden"
    >
      <div role="group" :aria-label="$t('app.mobileViews')" class="flex flex-1 rounded-full border border-ink-200 bg-white p-0.5">
        <button
          v-for="view in (['edit', 'preview'] as const)"
          :key="view"
          type="button"
          class="inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors"
          :class="mobileView === view ? 'bg-ink-900 text-paper' : 'text-ink-700'"
          :aria-pressed="mobileView === view"
          @click="setMobileView(view)"
        >
          {{ view === 'edit' ? $t('app.mobileEdit') : $t('app.mobilePreviewShort') }}
        </button>
      </div>
      <BaseButton class="flex-1" :variant="canExport ? 'primary' : 'outline'" :loading="isExporting" @click="handleExport">
        {{ isExporting ? $t('export.loading') : $t('app.mobileDownload') }}
      </BaseButton>
    </div>

    <Transition name="toast">
      <div
        v-if="toastMessage"
        class="screen-only fixed left-[max(1rem,env(safe-area-inset-left))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex items-start gap-3 rounded-2xl bg-ink-900 px-4 py-3 text-sm leading-relaxed text-paper shadow-card lg:bottom-6 lg:left-auto lg:right-6 lg:max-w-md"
        :class="fieldFocused ? 'bottom-[calc(1rem+env(safe-area-inset-bottom))]' : 'bottom-[calc(6rem+env(safe-area-inset-bottom))]'"
        role="status"
        aria-live="polite"
        @pointerenter="$event.pointerType === 'mouse' && pauseToast()"
        @pointerleave="$event.pointerType === 'mouse' && resumeToast()"
        @focusin="pauseToast"
        @focusout="resumeToast"
      >
        <p class="min-w-0 flex-1">{{ toastMessage }}</p>
        <button
          v-if="toastActionLabel"
          type="button"
          class="min-h-11 shrink-0 rounded-full px-2 text-sm font-semibold text-paper underline decoration-paper/50 underline-offset-4 hover:decoration-paper"
          @click="runToastAction"
        >
          {{ toastActionLabel }}
        </button>
      </div>
    </Transition>

    <ConfirmDialog />

    <PdfDocument
      :form="form"
      :relationships="visibleRelationships"
      :references="visibleReferences"
    />
  </div>
</template>

<script setup lang="ts">
import AppHeader from './components/AppHeader.vue';
import ProfileFormSection from './components/ProfileFormSection.vue';
import TraitsSection from './components/TraitsSection.vue';
import RelationshipsSection from './components/RelationshipsSection.vue';
import ReferencesSection from './components/ReferencesSection.vue';
import SkillsSection from './components/SkillsSection.vue';
import ResumePreview from './components/ResumePreview.vue';
import ConfirmDialog from './components/ConfirmDialog.vue';
import PdfDocument from './components/PdfDocument.vue';
import BaseButton from './components/ui/BaseButton.vue';
import { computed, nextTick, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue';
import { useTranslation } from 'i18next-vue';
import { useLoveResumeForm } from './composables/useLoveResumeForm';
import { GUIDE_EXAMPLES } from './content/examples';

const {
  form,
  isExample,
  isFirstRun,
  hasContent,
  canExport,
  isExporting,
  saveStatus,
  saveLabel,
  retrySave,
  toastMessage,
  toastActionLabel,
  runToastAction,
  pauseToast,
  resumeToast,
  newTrait,
  newValue,
  relationshipDraft,
  referenceDraft,
  skillDraft,
  addTrait,
  addValue,
  removeTrait,
  removeValue,
  addRelationship,
  updateRelationship,
  removeRelationship,
  addReference,
  updateReference,
  removeReference,
  addSkill,
  removeSkill,
  resetTraits,
  loadExample,
  loadGuideExample,
  clearAll,
  generatePdf,
  privacyLabel,
  privacyNotice,
  visibleRelationships,
  visibleReferences
} = useLoveResumeForm();

provide('isExample', isExample);

const mobileView = ref<'edit' | 'preview'>('edit');
const fieldFocused = ref(false);

const scrollToMain = (): void => {
  document.getElementById('main')?.scrollIntoView({ block: 'start' });
};

const { t, i18next } = useTranslation();

const guides = computed(() => GUIDE_EXAMPLES.filter((guide) => guide.language === i18next.language));

const sectionNav = [
  { id: 'form-top', label: 'nav.profile' },
  { id: 'sec-traits', label: 'nav.traits' },
  { id: 'sec-relationships', label: 'nav.relationships' },
  { id: 'sec-references', label: 'nav.references' },
  { id: 'sec-skills', label: 'nav.skills' }
];

const activeSection = ref('form-top');
const sectionNavEl = ref<HTMLElement | null>(null);
let sectionObserver: IntersectionObserver | null = null;

watch(activeSection, (id) => {
  const chip = sectionNavEl.value?.querySelector<HTMLElement>(`a[href="#${id}"]`);
  const nav = sectionNavEl.value;
  if (!chip || !nav) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  nav.scrollTo({ left: chip.offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
});

const scrollByView: Record<'edit' | 'preview', number | null> = { edit: null, preview: null };

const setMobileView = async (view: 'edit' | 'preview'): Promise<void> => {
  if (mobileView.value === view) return;
  scrollByView[mobileView.value] = window.scrollY;
  mobileView.value = view;
  await nextTick();
  const saved = scrollByView[view];
  if (saved === null) scrollToMain();
  else window.scrollTo({ top: saved, behavior: 'instant' });
};

const nameErrorShown = ref(false);
const nameError = computed(() =>
  nameErrorShown.value && !form.fullName.trim() ? t('profile.fullNameRequired') : ''
);

const focusName = (): void => {
  const input = document.querySelector<HTMLInputElement>('#form-top input');
  input?.focus({ preventScroll: true });
  input?.scrollIntoView({ block: 'center' });
};

const handleExport = async (): Promise<void> => {
  if (canExport.value) {
    await generatePdf();
    return;
  }
  nameErrorShown.value = true;
  if (mobileView.value === 'edit') {
    focusName();
    return;
  }
  mobileView.value = 'edit';
  await nextTick();
  focusName();
};

const handleClearAll = async (): Promise<void> => {
  if (await clearAll()) focusName();
};

// Keep keyboard focus in place when an item is removed: move it to the next
// remove button of the same list, or to the list's add control.
const onRemoveClick = (event: MouseEvent): void => {
  const button = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-remove]');
  const group = button?.dataset.remove;
  const scope = button?.closest<HTMLElement>('[id^="sec-"]');
  if (!button || !group || !scope) return;
  const index = [...scope.querySelectorAll(`[data-remove="${group}"]`)].indexOf(button);
  void nextTick(() => {
    if (button.isConnected) return;
    const remaining = scope.querySelectorAll<HTMLElement>(`[data-remove="${group}"]`);
    const next = remaining[Math.min(index, remaining.length - 1)];
    const add = scope.querySelector<HTMLElement>(`[data-add="${group}"]`);
    const target =
      next ??
      (add?.matches('input, button') ? add : add?.querySelector<HTMLElement>('input, button')) ??
      scope.querySelector<HTMLElement>('input, textarea');
    target?.focus();
  });
};

const isTextField = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement && target.matches('input:not([type=range]), textarea, select');

const onFocusIn = (event: FocusEvent): void => {
  fieldFocused.value = isTextField(event.target);
};

const onFocusOut = (event: FocusEvent): void => {
  if (!isTextField(event.relatedTarget)) fieldFocused.value = false;
};

const onAnchorClick = (event: MouseEvent): void => {
  const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
    'a[href="#form-top"], a[href="#confidentialite"], a[href="#local-data"], a[href="#preview"]'
  );
  if (!link) return;
  const target = link.getAttribute('href')?.slice(1) ?? 'form-top';
  const view = target === 'preview' ? 'preview' : 'edit';
  if (mobileView.value === view) return;
  event.preventDefault();
  mobileView.value = view;
  void nextTick(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }));
};

// Lien venant d'un guide : le paramètre est retiré pour qu'un rechargement garde les modifications.
const openExampleFromUrl = (): void => {
  const url = new URL(window.location.href);
  const slug = url.searchParams.get('example');
  if (slug === null) return;
  url.searchParams.delete('example');
  window.history.replaceState(window.history.state, '', url);
  void loadGuideExample(slug);
};

onMounted(() => {
  openExampleFromUrl();
  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) activeSection.value = visible.target.id;
    },
    { rootMargin: '-20% 0px -70% 0px' }
  );
  sectionNav.forEach(({ id }) => {
    const el = document.getElementById(id);
    if (el) sectionObserver?.observe(el);
  });
  document.addEventListener('click', onAnchorClick);
  document.addEventListener('click', onRemoveClick);
  document.addEventListener('focusin', onFocusIn);
  document.addEventListener('focusout', onFocusOut);
});

onBeforeUnmount(() => {
  sectionObserver?.disconnect();
  document.removeEventListener('click', onAnchorClick);
  document.removeEventListener('click', onRemoveClick);
  document.removeEventListener('focusin', onFocusIn);
  document.removeEventListener('focusout', onFocusOut);
});
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 180ms ease,
    transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
