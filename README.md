# MySGG — Smart Manufacturing Solutions

> Corporate website for MySGG Public Company Limited, a leading manufacturer and comprehensive industrial packaging solutions provider based in Thailand.

Built with **Next.js 14**, **React 18**, and **TypeScript** — featuring bilingual support (Thai/English), smooth scroll animations, and a fully responsive design.

---

## Features

- **Bilingual (TH/EN)** — Real-time language switching via React Context. All content across every section toggles instantly between Thai and English without page reload.
- **Responsive Design** — Fully optimized for desktop, tablet, and mobile. Includes a hamburger menu for smaller screens.
- **Scroll Animations** — Intersection Observer-based reveal animations for a polished, modern feel.
- **Animated Stats Counter** — Numbers count up dynamically when the stats section comes into view.
- **Investor Relations** — Dedicated section with stock ticker display, financial reports, governance, and dividend policy information.
- **Contact Form** — Interactive contact form with subject selection and form validation.
- **Back to Top** — Floating button that appears on scroll for quick navigation.
- **SEO Ready** — Proper meta tags, Open Graph data, and semantic HTML structure.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14.2.15 | React framework with SSR/SSG |
| React | 18.3.x | UI component library |
| TypeScript | 5.4.x | Type safety |
| Font Awesome | 6.4.0 | Icons (via CDN) |
| CSS Custom Properties | — | Theming and design tokens |

---

## Project Structure

```
MySGG/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles, CSS variables, responsive design
│   │   ├── layout.tsx           # Root layout with metadata and font imports
│   │   └── page.tsx             # Main page with LanguageProvider wrapper
│   ├── components/
│   │   ├── Navbar.tsx           # Navigation bar with language switcher (TH/EN)
│   │   ├── Hero.tsx             # Hero banner section
│   │   ├── StatsBar.tsx         # Animated statistics counter
│   │   ├── About.tsx            # Company information
│   │   ├── Products.tsx         # Product catalog (6 categories)
│   │   ├── Services.tsx         # Service offerings (4 services)
│   │   ├── InvestorRelations.tsx # IR section with stock ticker
│   │   ├── News.tsx             # News and events
│   │   ├── Contact.tsx          # Contact form and company details
│   │   ├── Footer.tsx           # Footer with CTA banner and sitemap
│   │   ├── ScrollReveal.tsx     # Intersection Observer animation wrapper
│   │   └── BackToTop.tsx        # Scroll-to-top floating button
│   └── context/
│       └── LanguageContext.tsx   # i18n context with all TH/EN translations
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.x or later
- **npm** 9.x or later (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/panukethirun/MySGG.git
cd MySGG

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## Bilingual System

The language system is built with React Context API — no external i18n library required.

**How it works:**

1. `LanguageContext.tsx` holds all translations as a key-value map for both `th` and `en` locales.
2. The `LanguageProvider` wraps the entire app in `page.tsx`.
3. Any component calls `useLanguage()` to access:
   - `lang` — current language (`'th'` or `'en'`)
   - `setLang(lang)` — switch language
   - `t(key)` — get translated string by key

**Adding a new translation:**

```tsx
// In LanguageContext.tsx, add to the translations object:
'section.newKey': { th: 'ข้อความภาษาไทย', en: 'English text' },

// In your component:
const { t } = useLanguage()
<p>{t('section.newKey')}</p>
```

---

## Design System

The project uses CSS Custom Properties for consistent theming:

| Variable | Value | Usage |
|---|---|---|
| `--primary` | `#F57C00` | Brand orange — buttons, accents, highlights |
| `--primary-dark` | `#E65100` | Hover states, gradients |
| `--dark` | `#1A1A1A` | Text, dark backgrounds |
| `--white` | `#FFFFFF` | Light backgrounds, text on dark |
| `--shadow` | `0 4px 20px rgba(0,0,0,0.1)` | Card shadows |
| `--transition` | `all 0.3s ease` | Smooth animations |

---

## Sections Overview

| Section | Description |
|---|---|
| **Hero** | Main banner with tagline, CTA buttons, and floating certification badges |
| **Stats Bar** | Animated counters: 20+ years, 500+ clients, 150+ products, 1200+ employees |
| **About** | Company story, vision, and certification badges (ISO, GMP, Eco, R&D) |
| **Products** | 6 packaging categories: Food, Medical, Consumer, Agricultural, Eco, Custom |
| **Services** | 4 core services: Design, R&D, Full Production, Global Delivery |
| **Investor Relations** | Stock ticker (SET), financial reports, governance, dividends |
| **News** | Latest company news and events with date and description |
| **Contact** | Office details, map placeholder, and interactive inquiry form |
| **Footer** | CTA banner, sitemap links, and social media |

---

## License

This project is proprietary to MySGG Public Company Limited.

---

<p align="center">
  <strong>MySGG</strong> — Smart Manufacturing Solutions<br/>
  © 2026 MySGG Public Company Limited. All rights reserved.
</p>
