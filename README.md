# GNORT — Personal Portfolio

A personal portfolio site for **GNORT**, built from the ground up on the "About me" section of his GitHub profile README. Vue 3 + Tailwind CSS, fully bilingual (Vietnamese / English), with light/dark/system theming and a design language built around One UI–style squircles.

🇻🇳 [Đọc bằng tiếng Việt](./README.vi.md)

---

## ✨ Features

- **Vue 3 + Vite** — composition API throughout, no unnecessary state libraries.
- **Tailwind CSS v4** — utility-first styling, custom design tokens (CSS variables) for the navy/gold brand palette.
- **Bilingual (VI / EN)** — powered by `vue-i18n`, auto-detects the browser language on first visit, remembered afterwards.
- **Light / Dark / System theme** — a squircle segmented control in the header; persisted to `localStorage`; a blocking inline script in `index.html` prevents the flash of the wrong theme on load.
- **Signature squircle system** — avatar, icon tiles, cards, buttons, and badges all share the same superellipse corner language (a nod to the "One UI–style squircle icons, no emoji" line in the original README).
- **Icon-only UI** — no emoji anywhere in the interface; all icons come from `lucide-vue-next`.
- **Typewriter hero** — cycles through GNORT's roles (Full-stack Developer, PWA Enthusiast, UI/UX Lover…) in the active language.
- **Scroll-spy navigation** — the active nav link tracks the section currently in view.
- **Scroll-reveal animations** — sections fade/slide in as they enter the viewport, via a lightweight custom `v-reveal` directive.
- **Convenience features**
  - Copy-to-clipboard email button with inline confirmation.
  - Floating "back to top" button that appears after scrolling.
  - Responsive hamburger menu on mobile.
  - Skeleton loading shimmer while the embedded GitHub stat images load.
- **Fully responsive** — mobile-first layout, tested down to small phone widths.
- **Accessible** — visible focus rings, `aria-*` attributes on interactive controls, `prefers-reduced-motion` respected everywhere animation is used.
- **Be Vietnam Pro** typeface, self-hosted (Latin + Vietnamese subsets, weights 400–800) — no external font request at runtime.
- **Favicon & manifest** — squircle "G" monogram favicon (SVG + PNG + ICO fallbacks) and a `site.webmanifest` for "Add to Home Screen" polish.

## 🗂️ Project structure

```
gnort-portfolio/
├── public/
│   ├── favicon.svg / favicon.ico / favicon-*.png   ← squircle "G" monogram
│   ├── icon-192.png / icon-512.png / apple-touch-icon.png
│   ├── fonts/                                       ← self-hosted Be Vietnam Pro (.woff2)
│   └── site.webmanifest
├── src/
│   ├── assets/
│   │   ├── fonts.css        ← @font-face declarations
│   │   └── main.css         ← Tailwind import + design tokens + squircle system
│   ├── components/
│   │   ├── AppHeader.vue         nav, scroll-spy, mobile menu
│   │   ├── HeroSection.vue       typewriter hero
│   │   ├── AboutSection.vue
│   │   ├── SkillsSection.vue
│   │   ├── ServicesSection.vue
│   │   ├── StatsSection.vue      embeds GitHub stat images
│   │   ├── ContactSection.vue    copy-email, links
│   │   ├── FooterSection.vue
│   │   ├── BackToTopFab.vue
│   │   ├── SquircleMark.vue      the "G" logo mark
│   │   ├── ThemeSwitch.vue
│   │   └── LangSwitch.vue
│   ├── composables/
│   │   ├── useTheme.js       light/dark/system + localStorage
│   │   ├── useScrollSpy.js
│   │   └── vReveal.js        scroll-reveal directive
│   ├── i18n/
│   │   ├── index.js
│   │   └── locales/
│   │       ├── en.json
│   │       └── vi.json
│   ├── App.vue
│   └── main.js
└── index.html
```

## 🚀 Getting started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build → outputs to dist/
npm run build

# preview the production build locally
npm run preview
```

Requires Node.js 18+.

## 🎨 Customizing

- **Content & translations** — edit `src/i18n/locales/en.json` and `vi.json`. Every visible string lives there; nothing is hardcoded in the components.
- **Colors** — edit the CSS variables at the top of `src/assets/main.css` (`:root` for light, `:root.dark` for dark). The whole site derives from `--bg`, `--surface`, `--ink`, `--gold`, etc.
- **GitHub username** — the stats images in `StatsSection.vue` and links in `ContactSection.vue` / `FooterSection.vue` point to `gnort67`; update the `GH_USER` constant and links if needed.
- **Email** — set in `src/components/ContactSection.vue` (`EMAIL` constant).

## 🧩 Tech stack

Vue 3 · Vite · Tailwind CSS v4 · vue-i18n · lucide-vue-next

---

Built with the help of **Claude** (Anthropic).
