<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useTheme } from "../composables/useTheme";
import { Github, Eye } from "lucide-vue-next";

const { t } = useI18n();
const { mode } = useTheme();

const GH_USER = "gnort67";

const images = [
  { key: "stats", src: `https://github-readme-stats.vercel.app/api?username=${GH_USER}&show_icons=true&theme=dark&hide_border=true&bg_color=1a1a2e&title_color=d4af37&icon_color=d4af37&text_color=ffffff`, alt: "GitHub stats" },
  { key: "langs", src: `https://github-readme-stats.vercel.app/api/top-langs/?username=${GH_USER}&layout=compact&theme=dark&hide_border=true&bg_color=1a1a2e&title_color=d4af37&text_color=ffffff`, alt: "Top languages" },
  { key: "streak", src: `https://github-readme-streak-stats.herokuapp.com/?user=${GH_USER}&theme=dark&hide_border=true&background=1a1a2e&ring=d4af37&fire=d4af37&currStreakLabel=d4af37`, alt: "Contribution streak" },
];

const loaded = ref({});
function onLoad(key) {
  loaded.value = { ...loaded.value, [key]: true };
}
</script>

<template>
  <section id="stats" class="py-24 sm:py-32 border-t" style="border-color: var(--border);">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">
      <div class="flex flex-wrap items-end justify-between gap-4" v-reveal>
        <div class="max-w-2xl">
          <p class="eyebrow mb-3">{{ t('stats.eyebrow') }}</p>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">{{ t('stats.title') }}</h2>
        </div>
        <a
          href="https://github.com/gnort67"
          target="_blank"
          rel="noopener noreferrer"
          class="squircle-sm px-5 h-11 inline-flex items-center gap-2 font-bold text-sm border transition-colors hover:bg-surface-2"
          style="border-color: var(--border);"
        >
          <Github :size="16" :stroke-width="2.25" />
          {{ t('stats.followers') }}
        </a>
      </div>

      <div class="mt-12 grid lg:grid-cols-2 gap-5">
        <div
          v-for="img in images.slice(0, 2)"
          :key="img.key"
          class="squircle-sm overflow-hidden bg-surface-2 relative"
          v-reveal
        >
          <div v-if="!loaded[img.key]" class="skeleton absolute inset-0 squircle-sm"></div>
          <img
            :src="img.src"
            :alt="img.alt"
            loading="lazy"
            @load="onLoad(img.key)"
            class="w-full h-auto block transition-opacity duration-500"
            :class="loaded[img.key] ? 'opacity-100' : 'opacity-0'"
          />
        </div>
      </div>

      <div class="mt-5 squircle-sm overflow-hidden bg-surface-2 relative" v-reveal>
        <div v-if="!loaded[images[2].key]" class="skeleton absolute inset-0 squircle-sm"></div>
        <img
          :src="images[2].src"
          :alt="images[2].alt"
          loading="lazy"
          @load="onLoad(images[2].key)"
          class="w-full h-auto block transition-opacity duration-500"
          :class="loaded[images[2].key] ? 'opacity-100' : 'opacity-0'"
        />
      </div>

      <p class="mt-4 flex items-center gap-2 text-xs font-medium text-muted">
        <Eye :size="14" />
        {{ t('stats.profile_views') }}
      </p>
    </div>
  </section>
</template>
