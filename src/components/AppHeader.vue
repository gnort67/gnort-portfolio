<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { Menu, X } from "lucide-vue-next";
import SquircleMark from "./SquircleMark.vue";
import ThemeSwitch from "./ThemeSwitch.vue";
import LangSwitch from "./LangSwitch.vue";
import { useScrollSpy } from "../composables/useScrollSpy";

const { t } = useI18n();
const sectionIds = ["home", "about", "skills", "services", "stats", "contact"];
const { active } = useScrollSpy(sectionIds);

const mobileOpen = ref(false);

const links = [
  { id: "about", label: () => t("nav.about") },
  { id: "skills", label: () => t("nav.skills") },
  { id: "services", label: () => t("nav.services") },
  { id: "stats", label: () => t("nav.stats") },
  { id: "contact", label: () => t("nav.contact") },
];

function go(id) {
  mobileOpen.value = false;
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
</script>

<template>
  <header class="fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md" style="background-color: color-mix(in srgb, var(--bg) 82%, transparent); border-color: var(--border);">
    <div class="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
      <button class="flex items-center gap-2.5 shrink-0" @click="go('home')" aria-label="GNORT — home">
        <SquircleMark :size="34" />
        <span class="font-extrabold tracking-tight text-lg text-ink">GNORT</span>
      </button>

      <nav class="hidden md:flex items-center gap-1" aria-label="Primary">
        <button
          v-for="link in links"
          :key="link.id"
          @click="go(link.id)"
          class="px-3.5 py-2 rounded-full text-sm font-semibold transition-colors duration-200"
          :class="active === link.id ? '' : 'text-ink-soft hover:text-ink'"
          :style="active === link.id ? { color: 'var(--gold)' } : {}"
        >
          {{ link.label() }}
        </button>
      </nav>

      <div class="flex items-center gap-2">
        <div class="hidden sm:flex items-center gap-2">
          <LangSwitch />
          <ThemeSwitch />
        </div>
        <button
          class="md:hidden squircle-sm grid place-items-center w-9 h-9 bg-surface-2"
          @click="mobileOpen = !mobileOpen"
          :aria-expanded="mobileOpen"
          aria-label="Menu"
        >
          <component :is="mobileOpen ? X : Menu" :size="18" :stroke-width="2.25" class="text-ink" />
        </button>
      </div>
    </div>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileOpen" class="md:hidden border-t bg-app" style="border-color: var(--border);">
        <nav class="flex flex-col px-5 py-3 gap-1" aria-label="Mobile">
          <button
            v-for="link in links"
            :key="link.id"
            @click="go(link.id)"
            class="text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors"
            :class="active === link.id ? 'bg-surface-2' : 'text-ink-soft'"
            :style="active === link.id ? { color: 'var(--gold)' } : {}"
          >
            {{ link.label() }}
          </button>
          <div class="flex items-center gap-2 px-3 pt-3">
            <LangSwitch />
            <ThemeSwitch />
          </div>
        </nav>
      </div>
    </transition>
  </header>
</template>
