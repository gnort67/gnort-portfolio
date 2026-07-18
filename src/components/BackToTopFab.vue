<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import { ArrowUp } from "lucide-vue-next";

const { t } = useI18n();
const visible = ref(false);

function onScroll() {
  visible.value = window.scrollY > 480;
}

function toTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

onMounted(() => window.addEventListener("scroll", onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <button
      v-if="visible"
      @click="toTop"
      class="fixed bottom-6 right-6 z-40 squircle-sm w-12 h-12 grid place-items-center shadow-lg"
      style="background: var(--gold); color: var(--bg);"
      :aria-label="t('footer.back_to_top')"
    >
      <ArrowUp :size="19" :stroke-width="2.5" />
    </button>
  </transition>
</template>
