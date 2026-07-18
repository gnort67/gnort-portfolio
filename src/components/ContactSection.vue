<script setup>
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { Mail, Github, Copy, Check } from "lucide-vue-next";

const { t } = useI18n();
const EMAIL = "hello@gnort.dev";
const copied = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch {
    /* clipboard unavailable — ignore, link still works */
  }
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

<template>
  <section id="contact" class="py-24 sm:py-32 border-t" style="border-color: var(--border);">
    <div class="max-w-6xl mx-auto px-5 sm:px-8">
      <div class="max-w-2xl mx-auto text-center" v-reveal>
        <p class="eyebrow mb-3">{{ t('contact.eyebrow') }}</p>
        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">{{ t('contact.title') }}</h2>
        <p class="mt-4 text-ink-soft leading-relaxed">{{ t('contact.description') }}</p>

        <div class="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            @click="copyEmail"
            class="squircle-sm px-6 h-12 inline-flex items-center gap-2 font-bold text-sm transition-transform duration-200 hover:-translate-y-0.5"
            style="background: var(--gold); color: var(--bg);"
          >
            <component :is="copied ? Check : Copy" :size="16" :stroke-width="2.5" />
            {{ copied ? t('contact.email_copied') : t('contact.email_copy') }}
          </button>
          <a
            href="https://github.com/gnort67"
            target="_blank"
            rel="noopener noreferrer"
            class="squircle-sm px-6 h-12 inline-flex items-center gap-2 font-bold text-sm border transition-colors duration-200 hover:bg-surface-2"
            style="border-color: var(--border);"
          >
            <Github :size="17" :stroke-width="2.25" />
            {{ t('contact.github') }}
          </a>
        </div>

        <p class="mt-5 text-sm text-muted flex items-center justify-center gap-1.5">
          <Mail :size="14" />
          {{ EMAIL }}
        </p>
      </div>
    </div>
  </section>
</template>
