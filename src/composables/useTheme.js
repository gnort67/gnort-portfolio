import { ref, watch } from "vue";

const STORAGE_KEY = "gnort-portfolio:theme";
const mode = ref(localStorage.getItem(STORAGE_KEY) || "system");
const media = window.matchMedia("(prefers-color-scheme: dark)");

function apply() {
  const isDark = mode.value === "dark" || (mode.value === "system" && media.matches);
  document.documentElement.classList.toggle("dark", isDark);
  document.documentElement.style.colorScheme = isDark ? "dark" : "light";
}

media.addEventListener("change", () => {
  if (mode.value === "system") apply();
});

apply();

watch(mode, (val) => {
  localStorage.setItem(STORAGE_KEY, val);
  apply();
});

export function useTheme() {
  function setMode(val) {
    mode.value = val;
  }
  return { mode, setMode };
}
