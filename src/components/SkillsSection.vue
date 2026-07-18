<script setup>
import { useI18n } from "vue-i18n";
import { Code2, Server, Database, Puzzle } from "lucide-vue-next";

const { t } = useI18n();

const categories = [
  { key: "frontend", icon: Code2 },
  { key: "backend", icon: Server },
  { key: "database", icon: Database },
  { key: "other", icon: Puzzle },
];

// Tech stack, mirrors the skillicons.dev badge row from the README
const stack = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Vite",
  "Tailwind", "Node.js", ".NET", "MongoDB", "Postgres", "Supabase",
  "Git", "GitHub", "Figma", "VS Code",
];
</script>

<template>
  <section id="skills" class="py-24 sm:py-32 border-t" style="border-color: var(--border);">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">
      <div class="max-w-2xl" v-reveal>
        <p class="eyebrow mb-3">{{ t('skills.eyebrow') }}</p>
        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">{{ t('skills.title') }}</h2>
      </div>

      <div class="mt-12 grid sm:grid-cols-2 gap-5">
        <div
          v-for="(cat, i) in categories"
          :key="cat.key"
          v-reveal="{ delay: (i % 2) * 100 }"
          class="card-surface squircle-sm p-6 flex gap-4"
        >
          <div class="squircle-sm w-11 h-11 grid place-items-center shrink-0" style="background: var(--surface-2);">
            <component :is="cat.icon" :size="20" :stroke-width="2" style="color: var(--gold);" />
          </div>
          <div>
            <h3 class="font-bold text-ink mb-1">{{ t(`skills.categories.${cat.key}.label`) }}</h3>
            <p class="text-sm leading-relaxed text-ink-soft">{{ t(`skills.categories.${cat.key}.items`) }}</p>
          </div>
        </div>
      </div>

      <div class="mt-16" v-reveal>
        <h3 class="eyebrow mb-6">{{ t('skills.stack_title') }}</h3>
        <div class="flex flex-wrap gap-2.5">
          <span
            v-for="tech in stack"
            :key="tech"
            class="squircle-sm px-4 py-2 text-sm font-semibold bg-surface-2 text-ink-soft transition-colors duration-200 hover:text-ink"
          >
            {{ tech }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
