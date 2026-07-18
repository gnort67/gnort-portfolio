<script setup>
import { useI18n } from "vue-i18n";
import { ArrowUp } from "lucide-vue-next";
import SquircleMark from "./SquircleMark.vue";

const { t } = useI18n();
const year = new Date().getFullYear();

function toTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
</script>

<template>
  <footer class="border-t py-14" style="border-color: var(--border);">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">
      <blockquote class="max-w-xl text-lg italic leading-relaxed text-ink-soft">
        “{{ t('footer.quote') }}”
      </blockquote>

      <div class="mt-10 flex flex-wrap items-center justify-between gap-6">
        <div class="flex items-center gap-3">
          <SquircleMark :size="30" />
          <p class="text-sm text-muted">
            {{ t('footer.made_with') }} <span class="font-bold text-ink">GNORT</span>
            <span class="mx-1">·</span>{{ t('footer.ai_note') }}
          </p>
        </div>

        <button
          @click="toTop"
          class="squircle-sm w-10 h-10 grid place-items-center border transition-colors hover:bg-surface-2"
          style="border-color: var(--border);"
          :aria-label="t('footer.back_to_top')"
        >
          <ArrowUp :size="16" :stroke-width="2.25" class="text-ink" />
        </button>
      </div>

      <p class="mt-8 text-xs text-muted">© {{ year }} GNORT. {{ t('footer.rights') }}</p>
    </div>
  </footer>
</template>
