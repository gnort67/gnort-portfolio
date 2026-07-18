import { ref, onMounted, onUnmounted } from "vue";

export function useScrollSpy(ids) {
  const active = ref(ids[0]);
  let observer;

  onMounted(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            active.value = entry.target.id;
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
  });

  onUnmounted(() => {
    observer?.disconnect();
  });

  return { active };
}
