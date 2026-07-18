<script setup>
import { useI18n } from "vue-i18n";
import { setLocale } from "../i18n";
import { Languages } from "lucide-vue-next";

const { locale, t } = useI18n();

function toggle() {
  setLocale(locale.value === "vi" ? "en" : "vi");
}
</script>

<template>
  <button
    type="button"
    @click="toggle"
    class="squircle-sm inline-flex items-center gap-1.5 px-3 h-8 bg-surface-2 hover:bg-surface-2/70 transition-colors duration-200 font-bold text-xs tracking-wide text-ink-soft"
    :aria-label="t('lang.label')"
  >
    <Languages :size="14" :stroke-width="2.25" />
    <span>{{ locale === 'vi' ? 'VI' : 'EN' }}</span>
  </button>
</template>
