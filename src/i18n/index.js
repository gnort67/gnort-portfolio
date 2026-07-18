import { createI18n } from "vue-i18n";
import en from "./locales/en.json";
import vi from "./locales/vi.json";

const STORAGE_KEY = "gnort-portfolio:lang";

function detectDefaultLocale() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "vi") return saved;
  const browser = navigator.language || navigator.userLanguage || "en";
  return browser.toLowerCase().startsWith("vi") ? "vi" : "en";
}

export const i18n = createI18n({
  legacy: false,
  locale: detectDefaultLocale(),
  fallbackLocale: "en",
  messages: { en, vi },
});

export function setLocale(locale) {
  i18n.global.locale.value = locale;
  localStorage.setItem(STORAGE_KEY, locale);
  document.documentElement.setAttribute("lang", locale);
}
