<script setup>
import { useI18n } from "vue-i18n";
import { watchEffect } from "vue";
import AppHeader from "./components/AppHeader.vue";
import HeroSection from "./components/HeroSection.vue";
import AboutSection from "./components/AboutSection.vue";
import SkillsSection from "./components/SkillsSection.vue";
import ServicesSection from "./components/ServicesSection.vue";
import StatsSection from "./components/StatsSection.vue";
import ContactSection from "./components/ContactSection.vue";
import FooterSection from "./components/FooterSection.vue";
import BackToTopFab from "./components/BackToTopFab.vue";

const { t, locale } = useI18n();

watchEffect(() => {
  document.title = t("meta.title");
  document.documentElement.setAttribute("lang", locale.value);
});
</script>

<template>
  <div class="min-h-screen bg-app text-ink">
    <AppHeader />
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ServicesSection />
      <StatsSection />
      <ContactSection />
    </main>
    <FooterSection />
    <BackToTopFab />
  </div>
</template>
