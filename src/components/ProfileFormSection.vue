<template>
  <Panel id="form-top" :title="$t('profile.title')" :subtitle="$t('profile.subtitle')">
    <div class="grid gap-5">
      <BaseInput
        v-model="form.fullName"
        :label="$t('profile.fullNameLabel')"
        :placeholder="$t('profile.fullNamePlaceholder')"
        autocomplete="name"
        :grid="false"
        :error="nameError"
        required
        sanitize
        :maxlength="80"
      />
      <BaseInput
        v-model="form.role"
        :label="$t('profile.roleLabel')"
        :placeholder="$t('profile.rolePlaceholder')"
        autocomplete="organization-title"
        :grid="false"
        sanitize
        :maxlength="120"
      />
      <BaseTextarea
        v-model="form.bio"
        :label="$t('profile.bioLabel')"
        :placeholder="$t('profile.bioPlaceholder')"
        :hint="$t('profile.bioHint')"
        :maxlength="700"
        sanitize
      />
      <PrivacyLegendSection v-model="form.privacy" />
    </div>
  </Panel>
</template>

<script setup lang="ts">
import type { LoveResumeForm } from '../types';
import Panel from './ui/Panel.vue';
import BaseInput from './ui/BaseInput.vue';
import BaseTextarea from './ui/BaseTextarea.vue';
import PrivacyLegendSection from './PrivacyLegendSection.vue';

defineProps<{
  nameError?: string;
  form: LoveResumeForm;
}>();
</script>
