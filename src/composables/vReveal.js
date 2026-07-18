// Lightweight scroll-reveal directive. Adds .reveal on bind and
// .is-visible once the element crosses into the viewport.
// Respects prefers-reduced-motion by revealing everything immediately.

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let observer;
function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  return observer;
}

export const vReveal = {
  mounted(el, binding) {
    if (prefersReducedMotion) {
      el.classList.add("reveal", "is-visible");
      return;
    }
    el.classList.add("reveal");
    if (binding.value?.delay) {
      el.style.transitionDelay = `${binding.value.delay}ms`;
    }
    getObserver().observe(el);
  },
};
