<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import { ArrowDown, Github } from "lucide-vue-next";
import SquircleMark from "./SquircleMark.vue";

const { t, tm, locale } = useI18n();

const roles = computed(() => tm("roles"));
const typed = ref("");
const roleIndex = ref(0);
let charIndex = 0;
let deleting = false;
let timer = null;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function tick() {
  const list = roles.value;
  if (!list || !list.length) return;
  const word = list[roleIndex.value % list.length];

  if (!deleting) {
    charIndex++;
    typed.value = word.slice(0, charIndex);
    if (charIndex === word.length) {
      deleting = true;
      timer = setTimeout(tick, 1500);
      return;
    }
  } else {
    charIndex--;
    typed.value = word.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex.value++;
    }
  }
  timer = setTimeout(tick, deleting ? 40 : 65);
}

onMounted(() => {
  if (reducedMotion) {
    typed.value = roles.value?.[0] || "";
    return;
  }
  timer = setTimeout(tick, 400);
});

onUnmounted(() => clearTimeout(timer));

// Restart the cycle text cleanly whenever the language changes.
import { watch } from "vue";
watch(locale, () => {
  clearTimeout(timer);
  charIndex = 0;
  deleting = false;
  roleIndex.value = 0;
  typed.value = "";
  if (reducedMotion) {
    typed.value = roles.value?.[0] || "";
    return;
  }
  timer = setTimeout(tick, 300);
});

function go(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
</script>

<template>
  <section id="home" class="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden">
    <!-- ambient backdrop -->
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="absolute -top-24 right-[-10%] w-[32rem] h-[32rem] rounded-full blur-3xl opacity-[0.14]" style="background: radial-gradient(circle, var(--gold), transparent 70%);"></div>
      <div class="absolute top-1/3 left-[-15%] w-[26rem] h-[26rem] rounded-full blur-3xl opacity-[0.10]" style="background: radial-gradient(circle, var(--gold-soft), transparent 70%);"></div>
    </div>

    <div class="max-w-6xl mx-auto px-5 sm:px-8 grid md:grid-cols-[1.15fr,0.85fr] gap-14 items-center">
      <div v-reveal>
        <p class="eyebrow mb-4">{{ t('hero.eyebrow') }}</p>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-ink">
          {{ t('hero.greeting') }}
          <span style="color: var(--gold);">GNORT</span>
        </h1>
        <p class="mt-4 text-xl sm:text-2xl font-bold h-9" style="color: var(--ink-soft);">
          <span>{{ typed }}</span><span class="typewriter-caret" style="color: var(--gold);">|</span>
        </p>
        <p class="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink-soft">
          {{ t('hero.description') }}
        </p>

        <div class="mt-9 flex flex-wrap items-center gap-3">
          <button
            @click="go('services')"
            class="squircle-sm px-6 h-12 inline-flex items-center gap-2 font-bold text-sm transition-transform duration-200 hover:-translate-y-0.5"
            style="background: var(--gold); color: var(--bg);"
          >
            {{ t('hero.cta_primary') }}
          </button>
          <a
            href="https://github.com/gnort67"
            target="_blank"
            rel="noopener noreferrer"
            class="squircle-sm px-6 h-12 inline-flex items-center gap-2 font-bold text-sm border transition-colors duration-200 hover:bg-surface-2"
            style="border-color: var(--border);"
          >
            <Github :size="17" :stroke-width="2.25" />
            {{ t('hero.cta_secondary') }}
          </a>
        </div>
      </div>

      <div class="relative flex justify-center md:justify-end" v-reveal="{ delay: 120 }">
        <div class="relative squircle w-56 h-56 sm:w-72 sm:h-72 grid place-items-center" style="background: linear-gradient(150deg, var(--surface-2), var(--surface));">
          <SquircleMark :size="140" animated />
        </div>
      </div>
    </div>

    <button
      @click="go('about')"
      class="hidden sm:flex mx-auto mt-16 items-center gap-2 text-xs font-semibold tracking-widest uppercase text-muted hover:text-ink transition-colors"
    >
      {{ t('hero.scroll') }}
      <ArrowDown :size="14" class="animate-bounce-slow" />
    </button>
  </section>
</template>

<style scoped>
.typewriter-caret {
  animation: blink 1s step-start infinite;
}
@keyframes blink {
  50% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .typewriter-caret { animation: none; }
}
.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}
@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(4px); }
}
</style>
