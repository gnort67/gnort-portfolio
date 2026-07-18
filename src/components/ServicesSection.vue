<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import {
  Globe, Zap, Puzzle, PaintBucket, Link2, Wrench,
} from "lucide-vue-next";

const { t, tm } = useI18n();
const list = computed(() => tm("services.list"));
const icons = [Globe, Zap, Puzzle, PaintBucket, Link2, Wrench];
</script>

<template>
  <section id="services" class="py-24 sm:py-32 border-t" style="border-color: var(--border);">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">
      <div class="max-w-2xl" v-reveal>
        <p class="eyebrow mb-3">{{ t('services.eyebrow') }}</p>
        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">{{ t('services.title') }}</h2>
      </div>

      <div class="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="(svc, i) in list"
          :key="i"
          v-reveal="{ delay: (i % 3) * 90 }"
          class="squircle-sm p-6 border transition-all duration-300 hover:-translate-y-1 hover-shadow group"
          style="border-color: var(--border);"
        >
          <div
            class="squircle-sm w-12 h-12 grid place-items-center mb-5 transition-colors duration-300"
            style="background: var(--surface-2);"
          >
            <component :is="icons[i]" :size="21" :stroke-width="2" style="color: var(--gold);" />
          </div>
          <h3 class="font-bold text-lg text-ink mb-2">{{ svc.title }}</h3>
          <p class="text-sm leading-relaxed text-ink-soft">{{ svc.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
