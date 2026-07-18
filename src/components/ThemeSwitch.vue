<script setup>
import { useI18n } from "vue-i18n";
import { Sun, Moon, MonitorSmartphone } from "lucide-vue-next";
import { useTheme } from "../composables/useTheme";

const { t } = useI18n();
const { mode, setMode } = useTheme();

const options = [
  { value: "light", icon: Sun, label: () => t("theme.light") },
  { value: "dark", icon: Moon, label: () => t("theme.dark") },
  { value: "system", icon: MonitorSmartphone, label: () => t("theme.system") },
];
</script>

<template>
  <div
    class="inline-flex items-center gap-0.5 p-1 squircle-sm bg-surface-2"
    role="radiogroup"
    :aria-label="t('theme.label')"
  >
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="radio"
      :aria-checked="mode === opt.value"
      :title="opt.label()"
      @click="setMode(opt.value)"
      class="squircle-sm relative grid place-items-center w-8 h-8 transition-colors duration-200 theme-option"
      :class="mode === opt.value ? 'is-active' : ''"
    >
      <component
        :is="opt.icon"
        :size="16"
        :stroke-width="2.25"
        :class="mode === opt.value ? 'text-gold' : 'text-muted'"
        :style="mode === opt.value ? { color: 'var(--gold)' } : {}"
      />
      <span class="sr-only">{{ opt.label() }}</span>
    </button>
  </div>
</template>
