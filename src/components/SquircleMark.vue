<script setup>
defineProps({
  size: { type: Number, default: 44 },
  animated: { type: Boolean, default: false },
});
</script>

<template>
  <div
    class="squircle relative grid place-items-center shrink-0"
    :class="animated ? 'mark-animated' : ''"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <span
      class="font-extrabold select-none"
      :style="{ fontSize: `${size * 0.5}px`, color: 'var(--bg)' }"
      aria-hidden="true"
    >G</span>
  </div>
</template>

<style scoped>
div.squircle {
  background: linear-gradient(145deg, var(--gold-soft), var(--gold) 60%, #8a6a12);
}

.mark-animated {
  animation: mark-breathe 3.2s ease-in-out 1;
}

@keyframes mark-breathe {
  0% { transform: scale(0.85); opacity: 0; filter: saturate(0.6); }
  55% { transform: scale(1.04); opacity: 1; filter: saturate(1.15); }
  100% { transform: scale(1); opacity: 1; filter: saturate(1); }
}

@media (prefers-reduced-motion: reduce) {
  .mark-animated { animation: none; }
}
</style>
