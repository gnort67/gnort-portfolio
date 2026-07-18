<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import {
  Smartphone, Layers, Palette, Package, Shapes, Sparkles,
} from "lucide-vue-next";

const { t, tm } = useI18n();
const items = computed(() => tm("about.items"));
const icons = [Smartphone, Layers, Palette, Package, Shapes, Sparkles];
</script>

<template>
  <section id="about" class="py-24 sm:py-32 border-t" style="border-color: var(--border);">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">
      <div class="max-w-2xl" v-reveal>
        <p class="eyebrow mb-3">{{ t('about.eyebrow') }}</p>
        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">{{ t('about.title') }}</h2>
      </div>

      <div class="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="(item, i) in items"
          :key="i"
          v-reveal="{ delay: (i % 3) * 90 }"
          class="card-surface squircle-sm p-6 transition-all duration-300 hover:-translate-y-1 hover-shadow"
        >
          <div class="squircle-sm w-11 h-11 grid place-items-center mb-4" style="background: var(--surface-2);">
            <component :is="icons[i]" :size="20" :stroke-width="2" style="color: var(--gold);" />
          </div>
          <h3 class="font-bold text-ink mb-1.5">{{ item.title }}</h3>
          <p class="text-sm leading-relaxed text-ink-soft">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
