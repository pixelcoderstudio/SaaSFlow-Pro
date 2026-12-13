# SaaSFlow Pro — Premium SaaS Website Template

A production-ready, frontend-only SaaS website template by **PixelCoderStudio**. SaaSFlow Pro pairs a luxurious dark theme with a carefully tuned light theme, seven complete marketing pages, polished product mockups, accessible motion, and real frontend interactions.

Everything ships as editable React components and predefined JavaScript/TypeScript data. There is no database, backend, authentication service, or paid API dependency.

---

## Highlights

- **7 complete pages** — Home, Features, Pricing, About, Blog, Blog Details, Contact
- **Utility routes** — 404, Privacy, Terms, Licenses
- **Full dark + light mode** with browser-side preference persistence
- **Premium design system** — semantic color tokens, glass surfaces, gradient accents, fine borders and glow
- **Live Brand & Theme Studio** — floating customizer drawer allowing buyers to test 5 brand accent palettes (`Electric Violet`, `Oceanic Cyan`, `Emerald Pulse`, `Cosmic Rose`, `Solar Amber`), switch dark/light mode, copy generated CSS token blocks, and jump between all pages
- **Interactive 4-Step Product Tour** — guided walkthrough modal with auto-play progression, keyboard navigation, and live UI previews
- **Real interactions** — command palette (`⌘K` / `Ctrl+K` or `/`), multi-currency pricing switcher (`USD`, `EUR`, `GBP`), interactive seat & plan recommender, FAQ accordions, testimonial carousel, animated counters, interactive ROI calculator, webhook payload playground, blog search/sort/filter/pagination, article reactions & text-size toggle, copy-link, native share, validated contact form with quick templates, active navigation, theme toggle and back-to-top
- **Reading feedback** — global scroll-progress indicator and article-level reading progress with a scroll-spy table of contents
- **Interactive multi-view dashboard mockup** — switchable workspace views (`Overview`, `Cohorts`, `Flows`), range-synced KPIs (`24h`, `7d`, `30d`, `1y`), live notifications popover, and AI insight cycler
- **SEO-friendly structure** — page-specific titles, meta descriptions, semantic landmarks and heading hierarchy
- **Accessibility-aware** — skip link, visible focus states, keyboard controls, ARIA labels, and reduced-motion support
- **Responsive** — mobile-first layouts from 320px through large desktop screens
- **Easy customization** — content, pricing, navigation, plans, articles and images live in small, documented data files

---

## Technology stack

| Tool | Purpose |
| --- | --- |
| React 19 | UI component architecture |
| Vite 7 | Development server and production bundling |
| TypeScript | Type-safe page and data code |
| Tailwind CSS 4 | Design system, responsive utilities |
| React Router DOM | Hash-based client-side routing |
| Framer Motion | Reveals, transitions, floating previews |
| Recharts | Dashboard area chart |
| Lucide React | Icon library |
| `vite-plugin-singlefile` | Optional single-file production output |

No paid runtime dependencies are required.

---

## Getting started

### Requirements

- Node.js **20.19+** or **22.12+**
- npm 10+

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in your browser.

### Production build

```bash
npm run build
```

The optimized build is written to `dist/`. The project uses `vite-plugin-singlefile`, so the production build is inlined into `dist/index.html` with all JavaScript and CSS. The demo photography is loaded from Pexels and includes a branded gradient fallback.

### Local preview of the production build

```bash
npm run preview
```

---

## Folder structure

```text
.
├── index.html                  # Document shell, fonts, default meta + theme bootstrap
├── README.md
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src
    ├── App.tsx                 # Providers + route configuration
    ├── main.tsx                # React entry point
    ├── index.css               # Design tokens, themes, base styles, animations
    ├── components
    │   ├── ui
    │   │   ├── Accordion.tsx
    │   │   ├── BillingToggle.tsx
    │   │   ├── Button.tsx
    │   │   ├── Counter.tsx
    │   │   ├── ImageWithFallback.tsx
    │   │   ├── Logo.tsx
    │   │   ├── Reveal.tsx
    │   │   ├── SectionHeading.tsx
    │   │   └── ThemeToggle.tsx
    │   ├── BackToTop.tsx
    │   ├── BlogCard.tsx
    │   ├── CommandPalette.tsx   # ⌘K / Ctrl+K / "/" quick launcher
    │   ├── CTASection.tsx
    │   ├── DemoDialog.tsx
    │   ├── FAQSection.tsx
    │   ├── Footer.tsx
    │   ├── Mockups.tsx          # Dashboard + feature preview compositions
    │   ├── Navbar.tsx
    │   ├── PageHero.tsx
    │   ├── PageTransition.tsx
    │   ├── PricingCards.tsx
    │   ├── ProductTourModal.tsx # 4-step interactive guided product tour
    │   ├── RoiCalculator.tsx    # Interactive homepage value model
    │   ├── ScrollProgress.tsx
    │   ├── StatsBand.tsx
    │   ├── TestimonialsCarousel.tsx
    │   └── ThemeCustomizer.tsx  # Live Brand & Theme Studio drawer
    ├── context
    │   ├── ThemeContext.tsx     # Dark/light theme + localStorage
    │   └── UIContext.tsx        # Demo auth dialog, toasts
    ├── data
    │   ├── about.ts
    │   ├── blog.ts
    │   ├── features.ts
    │   ├── images.ts
    │   ├── pricing.ts
    │   ├── site.ts
    │   └── testimonials.ts
    ├── hooks
    │   ├── usePageMeta.ts
    │   └── useReadingProgress.ts
    ├── layouts
    │   └── SiteLayout.tsx
    ├── pages
    │   ├── About.tsx
    │   ├── Blog.tsx
    │   ├── BlogPost.tsx
    │   ├── Contact.tsx
    │   ├── Features.tsx
    │   ├── Home.tsx
    │   ├── Legal.tsx
    │   ├── NotFound.tsx
    │   └── Pricing.tsx
    └── utils
        └── cn.ts                # Tailwind-aware class helper
```

---

## Customization guide

### 1. Brand colors and theme

All visual tokens live at the top of `src/index.css`.

Dark theme tokens are declared in `.dark`; light theme tokens are in `:root`:

```css
:root {
  --page: #f6f7fc;
  --surface: #ffffff;
  --text: #0b1224;
  --muted: #5b657c;
}

.dark {
  --page: #080b18;
  --surface: #10162a;
  --text: #f8fafc;
  --muted: #94a3b8;
}
```

Tailwind semantic utilities are generated from these values:

- `bg-page`, `bg-surface`, `bg-surface-2`, `bg-elevated`
- `text-ink`, `text-muted`
- `border-line`, `border-line-strong`
- Fixed brand accents: `brand`, `brand-light`, `violet`, `cyan`, `success`, `warning`, `danger`

Change a variable once and every page follows. Change the brand accents in the `@theme` block:

```css
--color-brand: #8b5cf6;
--color-violet: #a855f7;
--color-cyan: #22d3ee;
```

Update the light-mode accent overrides at the bottom of `index.css` if your new accent needs different contrast.

### 2. Logo and brand name

- Logo mark and wordmark: `src/components/ui/Logo.tsx`
- Brand names, tagline, email, address: `src/data/site.ts`
- Page titles use the `usePageMeta` hook and the default title in `index.html`
- Favicon: inline SVG in `index.html`

### 3. Navigation and footer

- Main navigation: `NAV_LINKS` in `src/data/site.ts`
- Footer groups: `FOOTER_GROUPS` in `src/data/site.ts`
- Social links: `SOCIALS` in `src/data/site.ts`
- Legal links: `LEGAL_LINKS` in `src/data/site.ts`
- Footer newsletter UI and behavior: `src/components/Footer.tsx`

Routes are declared in `src/App.tsx`. To add a page, create a component in `src/pages/`, then add a `<Route>` inside the `SiteLayout` route.

### 4. Pricing and plans

Edit **`src/data/pricing.ts`**:

- `PLANS` — names, taglines, monthly/yearly prices, feature lists, CTA behavior
- `PLAN_INCLUDES` — trust bullets shown near pricing
- `PRICING_COMPARISON` — comparison table rows, with optional `section: true` headings
- `PRICING_FAQS` — pricing page accordion content

The monthly/yearly switch is local React state (`useState`) and updates all plan cards and table headers instantly. `yearly` values are displayed as a per-month price when annual billing is selected.

### 5. Blog content

Edit `src/data/blog.ts`:

- `ARTICLES` — nine demo articles, including title, category, author, image, tags and structured content sections
- `BLOG_CATEGORIES` — filter categories
- `FEATURED_ARTICLE` — resolves from the article flagged `featured: true`
- `getRelatedArticles` — related-post logic

Article table-of-contents entries are generated automatically from `content[].heading`. Blog search, category filters and six-per-page pagination are all frontend state.

### 6. Features, about and testimonials

- `src/data/features.ts` — homepage feature cards, feature detail explorer, reporting list
- `src/data/about.ts` — team, mission/vision, values, timeline, stats
- `src/data/testimonials.ts` — customer stories and the question sets for home and contact

### 7. Images

All demo media URLs are centralized in `src/data/images.ts`. Images are from Pexels and are free to use under the Pexels license (see the in-app Licenses page).

`ImageWithFallback` renders a branded gradient, grid and sparkle fallback if an image fails to load, so no broken image icon appears. To use local photography, import the file from `src/assets/` and use that import as the `src`. This also ensures it is inlined in the single-file build.

### 8. Interactive demo dialog and toasts

- Demo login/signup flow: `src/components/DemoDialog.tsx`
- Toast and dialog state: `src/context/UIContext.tsx`
- Trigger from any component with:

```tsx
const { openAuth, showToast } = useUI();
openAuth("signup", "Professional");
showToast("Saved for this demo.", "success");
```

The dialog validates input locally and clearly states that no account is created.

---

## Frontend-only demo behavior

This template is deliberately frontend-only. It contains **no** database, Firebase, Supabase, MongoDB, MySQL, server API, payment processor, or authentication service.

| Feature | What actually happens |
| --- | --- |
| Login / signup | Local validation → demo success message; no account or session |
| Contact form | Local validation → confirmation with a “not sent” explanation |
| Newsletter | Local email validation → demo success; no email service |
| Pricing toggle | React state only |
| Blog search / filters / pagination | In-memory filtering of predefined arrays |
| Copy link | Browser `navigator.clipboard` with fallback |
| Native share | Browser Web Share API with copy-link fallback |
| Theme | Stored in `localStorage` under `saasflow-theme` |
| Command palette | Searches predefined page, feature, article and plan arrays with keyboard navigation |
| ROI calculator | Local slider math using illustrative assumptions; nothing is submitted |
| Scroll / reading progress | Visual only, computed from the current scroll position |
| Dashboard previews | Predefined demo data, Recharts rendering |

To connect a real form, post the validated payload to your own endpoint inside the relevant submit handler, then replace the demo confirmation copy. Never expose private API keys in frontend code.

---

## Routing and deployment

The template uses **`HashRouter`** so deep links work on purely static hosts without server rewrite rules (`#/features`, `#/blog/...`). This is why the production `dist/index.html` can be opened or hosted anywhere.

### Static hosting (recommended)

Deploy the contents of `dist/` to:

- **Netlify** — build command `npm run build`, publish directory `dist`
- **Vercel** — framework preset Vite, output directory `dist`
- **Cloudflare Pages** — build command `npm run build`, output directory `dist`
- **GitHub Pages** — publish the `dist` folder; hash routing requires no special fallback
- **Any shared host / S3 / static CDN** — upload `dist/index.html`

### Prefer clean URLs?

Swap `HashRouter` for `BrowserRouter` in `src/App.tsx`, then configure your host to rewrite all unknown routes to `index.html` (SPA fallback). For example, Netlify needs:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Vercel users can use a `vercel.json` rewrite. Without a rewrite, refreshing `/pricing` directly will 404 on static hosts.

The included `vite-plugin-singlefile` output means JavaScript and CSS are inlined. If you prefer standard hashed assets, remove the `viteSingleFile()` plugin from `vite.config.ts`.

---

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `⌘K` / `Ctrl+K` | Open or close the command palette |
| `/` | Open the command palette when not typing in a field |
| `↑` / `↓` | Move through command results |
| `Enter` | Open the highlighted result |
| `Home` / `End` | Jump to first or last result |
| `Esc` | Close the command palette, auth dialog or mobile menu |

Shortcuts are registered in `src/context/UIContext.tsx` and implemented in `src/components/CommandPalette.tsx`.

---

## Accessibility and performance notes

- Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` landmarks
- One `<h1>` per page and logical heading order
- Keyboard accessible navigation, tabs, toggles, accordions, modal dialog and carousel
- Visible `:focus-visible` states
- Escape closes the mobile menu and demo dialog
- Dialog focus management and tab cycling
- `prefers-reduced-motion` respected by CSS and Framer Motion
- Responsive images, lazy loading, and a visual fallback on failure
- Comparison table scrolls horizontally rather than overflowing the page
- Color tokens selected for readable contrast in both themes

---

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Included pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/features` | Features |
| `/pricing` | Pricing |
| `/about` | About |
| `/blog` | Blog listing |
| `/blog/:slug` | Article details |
| `/contact` | Contact |
| `/legal/privacy` | Sample privacy policy |
| `/legal/terms` | Sample terms |
| `/legal/licenses` | Credits & licenses |
| `/404` / unknown | Friendly not-found page |

---

## Demo content & licensing

- Company names, people, teams, testimonials, metrics, contact details, plans and articles are **fictional demo content**. Replace them before publishing.
- Photography: [Pexels](https://www.pexels.com/license/) — free commercial use, no attribution required. Credits are listed in `/legal/licenses`.
- Icons: Lucide (ISC License)
- Fonts: Inter and Manrope via Google Fonts (SIL Open Font License)
- React, React Router, Tailwind CSS, Framer Motion and Recharts retain their respective open-source licenses.
- The legal page copy is a starting point, **not legal advice**.

For questions about the template itself, use the support channel supplied with your PixelCoderStudio purchase.

---

Built with care by **PixelCoderStudio** · Build. Customize. Launch.
"# SaaSFlow-Pro" 
