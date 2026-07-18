# GNORT — Portfolio cá nhân

Trang portfolio cá nhân cho **GNORT**, được xây dựng dựa trên phần "About me" trong README hồ sơ GitHub của anh ấy. Vue 3 + Tailwind CSS, hỗ trợ song ngữ đầy đủ (Việt / Anh), có theme sáng/tối/hệ thống và ngôn ngữ thiết kế xoay quanh icon bo góc squircle kiểu One UI.

🇬🇧 [Read in English](./README.md)

---

## ✨ Tính năng

- **Vue 3 + Vite** — sử dụng Composition API xuyên suốt, không dùng thư viện quản lý state không cần thiết.
- **Tailwind CSS v4** — styling theo hướng utility-first, hệ thống design token (biến CSS) riêng cho bảng màu navy/gold thương hiệu.
- **Song ngữ (VI / EN)** — dùng `vue-i18n`, tự động nhận diện ngôn ngữ trình duyệt ở lần truy cập đầu tiên và ghi nhớ cho những lần sau.
- **Theme Sáng / Tối / Hệ thống** — bộ chuyển đổi dạng squircle trong header; được lưu vào `localStorage`; có đoạn script inline chạy trước trong `index.html` để tránh hiện tượng nháy sai theme khi tải trang.
- **Hệ thống squircle đặc trưng** — avatar, icon, thẻ nội dung, nút bấm và badge đều dùng chung ngôn ngữ bo góc superellipse (lấy cảm hứng từ dòng "One UI–style squircle icons, no emoji" trong README gốc).
- **Giao diện chỉ dùng icon** — không có emoji ở bất kỳ đâu trong giao diện; toàn bộ icon lấy từ `lucide-vue-next`.
- **Hero với hiệu ứng gõ chữ** — luân phiên hiển thị các vai trò của GNORT (Full-stack Developer, PWA Enthusiast, UI/UX Lover…) theo đúng ngôn ngữ đang chọn.
- **Điều hướng scroll-spy** — mục menu đang active sẽ tự động khớp với section đang hiển thị trên màn hình.
- **Hiệu ứng xuất hiện khi cuộn** — các section mờ dần / trượt lên khi vào tầm nhìn, thông qua directive `v-reveal` tự viết, nhẹ và không phụ thuộc thư viện ngoài.
- **Các tính năng tiện lợi**
  - Nút sao chép email vào clipboard, có xác nhận ngay trên nút.
  - Nút "lên đầu trang" dạng nổi, chỉ xuất hiện khi đã cuộn xuống.
  - Menu dạng hamburger responsive trên di động.
  - Hiệu ứng khung xương (skeleton) khi các ảnh thống kê GitHub đang tải.
- **Responsive hoàn chỉnh** — bố cục ưu tiên mobile-first, kiểm tra tốt trên màn hình điện thoại nhỏ.
- **Thân thiện với khả năng tiếp cận (a11y)** — viền focus rõ ràng, thuộc tính `aria-*` trên các control tương tác, tôn trọng `prefers-reduced-motion` ở mọi nơi có animation.
- **Font Be Vietnam Pro** được host cục bộ (bộ ký tự Latin + tiếng Việt, độ đậm 400–800) — không gọi font từ máy chủ ngoài khi chạy.
- **Favicon & manifest** — favicon monogram "G" dạng squircle (SVG + PNG + ICO dự phòng) và file `site.webmanifest` để hỗ trợ "Thêm vào màn hình chính".

## 🗂️ Cấu trúc dự án

```
gnort-portfolio/
├── public/
│   ├── favicon.svg / favicon.ico / favicon-*.png   ← monogram "G" dạng squircle
│   ├── icon-192.png / icon-512.png / apple-touch-icon.png
│   ├── fonts/                                       ← font Be Vietnam Pro host cục bộ (.woff2)
│   └── site.webmanifest
├── src/
│   ├── assets/
│   │   ├── fonts.css        ← khai báo @font-face
│   │   └── main.css         ← import Tailwind + design token + hệ thống squircle
│   ├── components/
│   │   ├── AppHeader.vue         nav, scroll-spy, menu di động
│   │   ├── HeroSection.vue       hero với hiệu ứng gõ chữ
│   │   ├── AboutSection.vue
│   │   ├── SkillsSection.vue
│   │   ├── ServicesSection.vue
│   │   ├── StatsSection.vue      nhúng ảnh thống kê GitHub
│   │   ├── ContactSection.vue    sao chép email, liên kết
│   │   ├── FooterSection.vue
│   │   ├── BackToTopFab.vue
│   │   ├── SquircleMark.vue      logo "G"
│   │   ├── ThemeSwitch.vue
│   │   └── LangSwitch.vue
│   ├── composables/
│   │   ├── useTheme.js       theme sáng/tối/hệ thống + localStorage
│   │   ├── useScrollSpy.js
│   │   └── vReveal.js        directive hiệu ứng cuộn
│   ├── i18n/
│   │   ├── index.js
│   │   └── locales/
│   │       ├── en.json
│   │       └── vi.json
│   ├── App.vue
│   └── main.js
└── index.html
```

## 🚀 Bắt đầu

```bash
# cài đặt các gói phụ thuộc
npm install

# chạy server phát triển (http://localhost:5173)
npm run dev

# build bản production → xuất ra thư mục dist/
npm run build

# xem trước bản build production
npm run preview
```

Yêu cầu Node.js 18 trở lên.

## 🎨 Tuỳ chỉnh

- **Nội dung & bản dịch** — chỉnh sửa `src/i18n/locales/en.json` và `vi.json`. Mọi chuỗi hiển thị đều nằm ở đây; không có chuỗi nào bị hard-code trong component.
- **Màu sắc** — chỉnh các biến CSS ở đầu file `src/assets/main.css` (`:root` cho theme sáng, `:root.dark` cho theme tối). Toàn bộ giao diện đều dựa trên `--bg`, `--surface`, `--ink`, `--gold`,...
- **Tên người dùng GitHub** — ảnh thống kê trong `StatsSection.vue` và các liên kết trong `ContactSection.vue` / `FooterSection.vue` đang trỏ tới `gnort67`; cập nhật hằng số `GH_USER` và các liên kết nếu cần.
- **Email** — thiết lập trong `src/components/ContactSection.vue` (hằng số `EMAIL`).

## 🧩 Công nghệ sử dụng

Vue 3 · Vite · Tailwind CSS v4 · vue-i18n · lucide-vue-next

---

Được xây dựng với sự hỗ trợ của **Claude** (Anthropic).
