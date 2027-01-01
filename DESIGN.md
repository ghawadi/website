# Ghawadi — Design Document

Architecture, narrative design, motion system, internationalisation, accessibility and delivery for **ghawadi.com**.

- Companion documents: [README.md](README.md) (setup & deployment) · [STYLE.md](STYLE.md) (visual language).

---

## 1. Product overview

**Ghawadi (غوادي)** is a technology company offering:

1. **Web & Mobile App Development** — interactive web platforms plus native and cross-platform apps for iOS and Android.
2. **Custom Software Development** — systems shaped around client operations, including ERP and CRM platforms.
3. **UI/UX Design** — user research, prototypes and intuitive digital interfaces.

It also operates two products: **Tahbeer (تحبير)**, an Arabic-first curated Islamic vocal audio platform, and **Maydan (ميدان)**, a bilingual classroom quiz-battle arena.

### Goals

| Goal | How the site delivers it |
| --- | --- |
| Make Ghawadi feel like a premium, confident technology brand | Cinematic "film" narrative, dark/light art direction, bespoke product illustrations, editorial typography |
| Explain the three services clearly | Dedicated service cards with concrete capability chips and pre-addressed contact links |
| Prove craft through real products | Full-width alternating product stories with faithful, code-built previews and live links; product names appear only in this section |
| Serve Arabic and English audiences equally | Complete dictionaries, true RTL layout, Arabic display/body faces, localised product mockups, RTL-aware motion and icons |
| Work beautifully in light and dark environments | Token-driven themes, pre-paint bootstrap, always-dark product stages |
| Convert visitors | Hero CTA, project and support email cards, one-click copy, ready-made topic emails, generic support help topics |
| Stay fast, accessible and cheap to run | Static build, self-hosted fonts, no backend or third-party scripts, single Nginx container |

### Non-goals

- No CMS, authentication, database, analytics or tracking cookies.
- No contact form backend — email actions use `mailto:` so conversations start directly in the visitor's mail client.
- No separate localised URLs — one page serves both languages and updates the document in place.
- Product previews are illustrative recreations, not live iframes or screenshots.
- No product names outside the Products section — not in the hero, support card, footer, structured data or social card. The hero visual is a Ghawadi Studio workspace only (no mobile quiz mockup).

---

## 2. Narrative & site map

The landing page is a single scroll-driven sequence, numbered like chapters. The preloader acts as a title card ("Lights. Camera. Code.") before the opening scene.

| # | Section | DOM id | Purpose | Signature moment |
| --- | --- | --- | --- | --- |
| — | Preloader | — | Title card shown on the first visit per session | Logo + bilingual wordmark, progress counter `000 → 100`, curtain lifts to reveal the hero |
| 0 | Hero | `#top` | Position Ghawadi, introduce the offer, route to contact/products | Three-line masked headline, constellation canvas, pointer-tilted Ghawadi Studio workspace (no product phone), floating glass chips |
| — | Capability marquee | — | Rhythmic transition after the hero | Infinite ticker pausing on hover |
| 01 | Manifesto | `#belief` | State the belief: software should feel like momentum | Large statement whose words illuminate as it scrolls; aside card "One team. Three crafts. Zero gaps." |
| 02 | Services | `#services` | Present the three disciplines | Three cards, each with a live animated diorama (apps, flow network, design transformation) |
| 03 | Products | `#products` | Showcase Tahbeer & Maydan | Alternating product stories with parallax dark stages and detailed product previews |
| — | Stats | — | Quick factual rhythm: 02 products, 03 disciplines, 02 languages, 100% tailored | Count-up numbers in a glowing band |
| 04 | Process | `#process` | Explain how Ghawadi works in four acts | Desktop: sticky "REC" monitor with four scenes + scroll-linked chapters. Mobile: one inline scene per chapter card |
| 05 | Contact | `#contact` | Convert and support | Particle finale, gradient "project" card, glass "support" card with generic help topics, copy buttons, ready-made topic emails |
| — | Footer | — | Brand, Explore, Services, Connect, direct emails, GitHub, back to top | Compact 4-column footer, responsive brand row + 3 → 2 → 1 columns; no product names |

Navigation order follows the scroll order: **Services → Products → Process → Contact**, with active-section highlighting driven by `IntersectionObserver`.

---

## 3. Architecture

### 3.1 Stack

- **React 19** function components rendered with `createRoot` in `StrictMode`.
- **TypeScript 5.9** strict mode (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`).
- **Vite 8** build (`target: 'es2022'`, CSS code splitting).
- **motion 12** (`motion/react`) for declarative and scroll-linked motion; **Lenis 1.3** for inertial wheel scrolling.
- **lucide-react** icons; brand spark and GitHub mark are inline SVG components in `Icons.tsx`.
- Plain modular CSS with custom properties — no runtime CSS-in-JS, no Tailwind.

### 3.2 Component tree

```text
main.tsx
└── StrictMode
    └── AppProvider (context/AppContext.tsx)
        └── App
            ├── AmbientGlow            fixed pointer spotlight
            ├── .film-grain            fixed animated noise overlay
            ├── Preloader              title card while intro phase ≠ done
            └── .site                  inert while the preloader is playing
                ├── Header
                │   ├── Brand (brand/logo-mark.svg + wordmark)
                │   ├── desktop nav + active section
                │   ├── language switch, theme toggle, CTA, menu button
                │   ├── scroll progress bar
                │   └── mobile overlay menu (AnimatePresence)
                ├── main#main
                │   ├── Hero → HeroStage (Studio workspace, no product phone)
                │   ├── Marquee
                │   ├── Manifesto → ManifestoWord
                │   ├── Services → ServiceCard → AppsScene / CustomScene / DesignScene
                │   ├── Products → ProductShowcase → TahbeerMockup / MaydanMockup
                │   ├── Stats → Counter
                │   ├── Process → DiscoverScene / DesignScene / BuildScene / LaunchScene
                │   └── Contact → ParticleField + project/generic support cards
                └── Footer → Brand (Explore / Services / Connect)
```

Shared primitives: `SplitText` (masked word reveal with gradient accents), `Reveal` (while-in-view fade/slide), `SectionHeading`, `ParticleField`, `Spark`, `GithubIcon`.

### 3.3 Content model

`src/i18n.ts` is the single source of truth for both languages:

```ts
const en = { meta, brand, preloader, nav, hero, marquee, manifesto, services, products, stats, process, contact, footer, a11y };
export type Copy = typeof en;
const ar: Copy = { /* same shape, native Arabic copy */ };
export const dictionaries: Record<Lang, Copy> = { en, ar };
```

- Accent phrases use `*asterisks*`; `lib/text.tsx` parses them into gradient segments (`parseSegments`), word tokens (`tokenize`) and rich inline nodes (`renderRich`).
- Headings with explicit lines use `\n` inside strings (`hero.titleLines` is an array of lines).
- Constants: `CONTACT_EMAIL`, `SUPPORT_EMAIL`, `GITHUB_URL`, `TAHBEER_URL`, `MAYDAN_URL`.
- `contact.support.topics` supplies generic help chips (Account & access, Technical questions, Feature guidance) so the support card never names products; the footer has no products column.
- `nav.services` / `products` / `process` / `contact` keys feed the header; footer columns are Explore + Services + Connect.

### 3.4 Styling layers

`src/styles/index.css` imports, in order: `tokens.css` → `base.css` → `header.css` → `hero.css` → `mockups.css` → `sections-a.css` (marquee, manifesto, services) → `sections-b.css` (products, stats, process) → `sections-c.css` (contact, support topics + section responsive rules) → `footer.css`.

Class naming is component-prefixed (`.hero-*`, `.hw-*`, `.tk-*`, `.md-*`, `.pm-*`, `.psl-*`, `.contact-*`) to avoid collisions without a CSS modules build step. Container queries (`cqw`, `cqh`, `@container`) scale the workspace, product and process mockups from tiny phones to large desktops.

### 3.5 Brand asset pipeline

- All identity sources live under `brand/`: `logo.jpeg` reference, `logo.svg` original export, `logo-mark.svg` production transparent gradient mark, `favicon.svg` midnight tile. React imports the mark directly via `import logoMark from '../../brand/logo-mark.svg'`.
- The original SVG stores its paths in an inverted-Y coordinate system (`translate(0 2048) scale(0.1 -0.1)`). `brand/logo-mark.svg` and `brand/favicon.svg` keep that transform, fixing the previously flipped mark: spark top-right, cloud/code stroke bottom-left, cyan “C” on the right.
- `scripts/generate-icons.mjs` (`npm run icons`) exports `brand/favicon.svg` into `public/` (`favicon.svg`, icon PNGs, Apple touch icon). `scripts/generate-og.mjs` (`npm run og`) renders `public/og-image.png` from the corrected mark, Fontsource faces and neutral copy chips (no product names). Generated files are committed; `public/` ships only web-ready assets.

---

## 4. Runtime state & data flow

### 4.1 `AppContext`

| Value | Source of truth | Persistence | Side effects |
| --- | --- | --- | --- |
| `lang`, `dir`, `isRTL` | Pathname (`/ar/` → Arabic) or `<html lang>` from inline bootstrap | `localStorage['ghawadi-lang']` | Updates `html.lang`, `html.dir`, `document.title`, description/OG/Twitter meta, `og:locale`, self-referencing canonical, `og:url`, and syncs the URL between `/` and `/ar/` |
| `theme` | `<html data-theme>` set by inline bootstrap | `localStorage['ghawadi-theme']` | Updates `data-theme`, `color-scheme`, `meta[name=theme-color]` |
| `t` | `dictionaries[lang]` | — | Re-renders all copy, mailto subjects and mockup language |

**First paint:** Both HTML shells (`index.html` for `/`, `ar/index.html` for `/ar/`) run a tiny synchronous script before CSS/React and share the same bundle. Theme order: saved value → `prefers-color-scheme: light` → dark fallback. `/` is strictly English; if the saved language or `navigator.language` indicates Arabic, the root script calls `location.replace('/ar/')` (preserving query/hash) before paint. `/ar/` always forces Arabic. `AppContext` derives its initial language from the path (`/ar/` → Arabic, otherwise English) so hydration always matches the prerendered shell; switching language updates the path via `history.replaceState` (`/` ↔ `/ar/`). This prevents theme/language flashes and keeps each language on a crawlable, self-canonical URL.

**Theme toggle:** adds `html.theme-transition` for ~520 ms, which temporarily applies colour transitions across the tree, then removes it so normal motion is unaffected.

### 4.2 Intro phase machine

`intro: 'playing' | 'leaving' | 'done'`

- Initial value is `done` when `prefers-reduced-motion: reduce` or `sessionStorage['ghawadi:intro'] === '1'`; otherwise `playing`.
- **playing:** Preloader is mounted; scroll is locked; `.site` is `inert`; hero entrance animations wait (`ready = false`).
- Preloader runs `animate(0, 100, { duration: 1.55, ease: [0.65, 0, 0.35, 1] })`; on completion it calls `onLeave()` → phase becomes `leaving`.
- **leaving:** scroll unlocks, session flag is written, hero becomes `ready` and animates in while the preloader panel lifts (`clip-path: inset(0 0 100% 0)`, 0.9 s curtain). A 1.05 s safety timer ensures `done`.
- **done:** Preloader unmounts; `.site` is interactive.

### 4.3 Smooth scroll service

`src/lib/smoothScroll.ts` owns a lazily created Lenis singleton:

```ts
new Lenis({
  autoRaf: true,
  duration: 1.1,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.4,
  anchors: { offset: -84, duration: 1.35 },
});
```

- Disabled entirely under `prefers-reduced-motion: reduce`; touch scrolling remains native.
- **Important:** Lenis treats the `offset` value as a delta subtracted from the target (`top = scrollPaddingTop - offset`). Global CSS therefore sets `scroll-padding-top: 0` while Lenis is active (`html.lenis`) and restores `84px` for the native fallback (`html:not(.lenis)`). All offsets use `-84` to land sections 84 px below the top (clear of the fixed header).
- `setScrollLocked(true)` toggles `html.is-scroll-locked` (overflow hidden) and stops/starts Lenis. Used by the preloader and mobile menu.
- `scrollToId(id)` scrolls to an element with the header offset; `scrollElementToCenter(el)` centres the process chapter for progress-button navigation; `scrollToTop()` returns to the hero.
- Header brand clicks, footer brand, back-to-top, skip link and mobile menu navigation all route through these helpers so behaviour is identical with and without Lenis.

### 4.4 Process act detection

On desktop the process media column is sticky; a four-chapter column scrolls beside it. `Process` observes `.process-chapter` elements with `IntersectionObserver` and `rootMargin: '-46% 0px -46% 0px'`; whichever chapter crosses the viewport centre updates `current`. The active act drives:

1. The sticky monitor scene and its blinds-style crossfade (`AnimatePresence`, keyed by `act.id + lang`).
2. The counter (`Act 02 of 04` / `الفصل 02 من 04`).
3. Chapter emphasis (opacity + gradient rail).

Progress buttons under the monitor call `setCurrent(index)` immediately and scroll the matching chapter to centre. Below 980 px the monitor is hidden and each chapter renders its own inline `ProcessScene`, so there is no opaque sticky overlay covering text.

---

## 5. Internationalisation & RTL

### 5.1 Language switching

- Toggling language never reloads the page; React re-renders with the other dictionary and `history.replaceState` swaps the path between `/` and `/ar/` (preserving search/hash). `document.title`, description, canonical, `og:url`, OG/Twitter title and locale update immediately. Result sections animate via keyed `SplitText` / scene layers; hero heading remounts with `key={lang}` for a fresh masked reveal when back at the top. Refreshing or sharing a language URL serves the matching static shell (`/ar/index.html`) with Arabic title/description/JSON-LD already in the HTML.
- `localStorage['ghawadi-lang']` persists the choice for subsequent visits.
- Mockup previews (rendered only in Products):
  - **Tahbeer** is always `dir="rtl" lang="ar"` because the product is Arabic-first; UI strings inside it are intentionally Arabic in both site languages.
  - **Maydan** follows the visitor’s language: labels, question, options, team names and floating chips all switch between English and Arabic.
- The hero workspace follows the visitor’s language; product names never appear in it.

### 5.2 RTL rules

- Layout uses CSS logical properties throughout (`margin-inline`, `padding-inline`, `inset-inline-start/end`, `border-inline-start`, `text-align: start`), so switching `dir` mirrors grids, cards, nav, footer and decorative accents automatically.
- Directional icons are swapped in React (`ArrowUpLeft`, `ArrowLeft`) based on `isRTL`; CSS hover nudges mirror with `[dir='rtl']` selectors.
- Scroll progress bar uses `scaleX` with `transform-origin` set to `right` in RTL.
- LTR content (emails, URLs, code, Latin product names, stats numbers) is isolated with `dir="ltr"`.
- Arabic text never receives positive letter-spacing or `text-transform`; Arabic-specific overrides remove tracking, adjust line-height/heights (e.g. `line-height: 1.34–1.6` for headings), and switch to Alexandria for display or IBM Plex Sans Arabic for body.
- Marquee rows keep a fixed LTR track so the loop stays seamless, while each phrase is individually marked `dir="rtl"` in Arabic.
- The brand lockup and brand mark are never mirrored; the logo always uses its original orientation (translating the source SVG’s inverted-Y transform correctly) in both languages.

### 5.3 Typography loading

Fonts are self-hosted through Fontsource:

- `Space Grotesk Variable` — English display / headings / numbers
- `Manrope Variable` — English body / small UI
- `Alexandria Variable` — Arabic display / wordmark (`غوادي`), geometric and confident
- `IBM Plex Sans Arabic` (400/500/600/700) — Arabic body, buttons, chips and mockup UI

Fonts load `font-display: swap`; CSS fallback stacks keep layouts stable. All font files are bundled into `dist/assets` (no Google Fonts requests).

---

## 6. Theme system

- Tokens live in `src/styles/tokens.css` on `:root, html[data-theme='dark']` and `html[data-theme='light']`. Components never hardcode theme colours.
- Dark palette: midnight `#04070f` → `#0a1122` surfaces, `#f3f6ff` text, blue→cyan accents. Primary buttons flip to a luminous cyan→periwinkle gradient with deep-navy text for contrast.
- Light palette: cool pearl `#f5f7fc` background, white glass surfaces, ink `#071126`, deeper blue→cyan accents for AA contrast. Primary buttons use deep royal blue with white text.
- Product stages (`.product-stage`, service visuals, process monitor, Tahbeer/Maydan mockups) pin `color-scheme: dark` with fixed palettes so they read as cinema screens regardless of theme.
- `meta[name=theme-color]` is synchronised (`#04070f` / `#f4f7fd`).
- Light/dark both have dedicated screenshots in QA for hero, services, products, process, contact and footer.

---

## 7. Motion system

Motion is designed as a short film: deliberate, eased, mostly transform/opacity, and always respectful of reduced-motion preferences. Core easing: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) for entrances; `cubic-bezier(0.76, 0, 0.24, 1)` for curtains/overlays.

| Moment | Technique | Duration / timing |
| --- | --- | --- |
| Intro title card | `animate()` progress, CSS counter, Framer clip-path exit | 1.55 s count + 0.9 s lift |
| Hero copy | Masked word `y: 114% → 0`, `opacity`, stagger 0.055 s | 0.95 s per word, starts 0.14 s |
| Hero exit on scroll | `useScroll` on hero → copy `y` / `opacity`, stage `y` | continuous, `start start → end start` |
| Hero stage | Pointer tilt (`rotateX/Y` springs, ±5°/±3.5°), floats, orbit spin, sheen, meter fill | 5–28 s ambient loops |
| Constellation canvas | 2D canvas, DPR ≤ 2, connected particles, pointer links, shooting stars | rAF; paused off-screen/hidden |
| Marquee | CSS `translateX(-50%)` over two identical groups | 42 s linear; pauses on hover |
| Manifesto | Each word’s opacity/y mapped from statement scroll progress via `useTransform` | 0.16 progress per word |
| Section headings | Parent `whileInView` triggers child variants; words rise from masks with index-delayed transitions | 0.9 s, stagger 0.045 s |
| Service cards | Reveal + hover lift, cursor-following spotlight, gradient border; scenes animate scan line, node pulses/data dashes, cursor/shine | 0.4–6 s loops |
| Product stages | `Reveal` wrapper + scroll-linked visual `y` parallax; mockups animate waveforms, tokens, pads, floats | continuous |
| Stats | Count-up from 0 with `animate` when panel enters view | 1.7 s |
| Process (desktop) | Sticky media, scene crossfade (opacity/scale/blur), gradient progress fills, chapter opacity/rail | 0.42 s transitions, 0.55–0.6 s chapter |
| Process scenes | Radar sweep, pulse rings, blinking cursor, SVG line draw (`stroke-dashoffset`), count-ups, orbit rings | 1.7–12 s loops |
| Contact | Same `ParticleField` at lower density, animated auroras, horizon gradient, hover lifts | continuous |
| Micro-interactions | Button sheen sweep, icon nudges, copy success state, theme icon rotate-fade, menu icon rotate-fade | 0.22–0.35 s |

### Reduced motion

- `App` skips the preloader entirely when `prefers-reduced-motion: reduce`.
- `useReducedMotion()` removes hero title transforms, split-word motion, parallax offsets and scene transition durations.
- Global CSS sets animations/transitions to near-zero, disables marquee motion (and wraps the first group), and removes decorative loops.
- Canvas `ParticleField` draws a single static frame (no rAF loop).
- Verified in QA: immediate content, no inert wrapper, no console errors.

### Performance guardrails

- Canvas caps DPR at 2, particle count scales with area (min 24, max 95), pauses on `IntersectionObserver` off-screen or `visibilitychange`, and cleans up listeners and frames.
- Scroll-linked effects use Motion values/transforms rather than React state on every frame (except the short intro/progress counters and process act index).
- `will-change` is limited to canvases, marquees, tilt targets and a few large layers.

---

## 8. Product previews

Both previews are original HTML/CSS/SVG compositions (not screenshots or iframes), built inside `container-type: inline-size` wrappers so `cqw` units scale typography, spacing and details fluidly.

### Tahbeer (تحبير)

- Visual direction from Tahbeer’s own style guide: warm parchment `#f7f1e4`, deep pine/teal `#072224` / `#0c5c53`, muted gold `#a37220` / `#e2b866`, Alexandria headings, geometric star motifs, manuscript calm.
- RTL UI: brand, nav (الرئيسية / المكتبة / المصحف / الأحاديث), search, hero “صوتٌ يُروى بإسناد”, three jewel-tone cover tiles (emerald, indigo, amber), library rows with “موثّق” badges, and a dark teal waveform player with “إسناد موثّق”.
- Floating proof cards: “تم التحقق — إسناد رقمي موثّق” and “كلمات متزامنة — تتبع التلاوة كلمةً بكلمة”.
- At ≤ 430 px container width: floating cards hide, nav/search compact, second track hides, waveform keeps playing.

### Maydan (ميدان)

- Visual direction from Maydan’s style guide: midnight control room `#070a18`, violet `#7c5cff`, sky `#4dc3ff`, mint `#2be3a4`, coral `#ff5d73`, amber `#ffc857`; Maydan gradient spark tile.
- Localised UI: browser chrome, top bar (brand, live room chip, director view), HUD (team names/scores, mode, timer), arena with grid floor, pads, hero tokens, a glass quiz card with four options (correct answer highlighted mint), and a Super meter.
- Floating proof chips: “11 native game modes” and “Bilingual · AR / EN” using logical positioning so they never cover the brand in RTL.
- At ≤ 430 px container width: floating chips hide, quiz card widens to 67%, director/mode labels collapse, and the arena adopts a taller fixed height for legibility.

A full interactive product would not be appropriate inside a marketing stage; the previews intentionally stay non-interactive (`role="img"` with an illustrated description; inner content `aria-hidden`).

---

## 9. Contact & email flows

- **Project card:** `contact@ghawadi.com`, copy button, “Send an email” with prefilled subject “Project inquiry — Ghawadi” and a short body template. Ready-made topics generate specific subjects for Web/mobile app, Custom software (ERP/CRM), and UI/UX design.
- **Support card:** `support@ghawadi.com`, copy button, “Contact support” mailto with subject “Support request — Ghawadi products” (bilingual), plus generic help chips (“Account & access”, “Technical questions”, “Feature guidance”). It deliberately names no products.
- Product links (Tahbeer / Maydan) live only inside the Products section; external links elsewhere are limited to GitHub.
- Copy uses `navigator.clipboard.writeText`, falling back to a hidden `<textarea>` + `execCommand('copy')`; success is announced via an `aria-live="polite"` status region and reverts after 2.2 s.
- All external GitHub links use `target="_blank"` with `rel="noopener noreferrer"` and accessible labels noting they open in a new tab.
- No data leaves the browser except through the visitor’s own email client.

---

## 10. Accessibility

- **Landmarks:** `header`, `nav` (desktop + mobile labels), `main#main`, sections with `aria-labelledby`, `footer`, `article` for cards/chapters.
- **Skip link:** “Skip to content” appears on focus, focuses `main` and scrolls to top through Lenis.
- **Headings:** one `h1` (hero), `h2` per section (split-word decorative spans are `aria-hidden`, the heading carries a clean `aria-label`), `h3` for cards/products/contact.
- **Focus management:** `:focus-visible` outlines use a theme-aware `--focus` colour; mobile menu makes `main` and `footer` `inert`, closes on `Escape` and returns focus to the menu button.
- **Preloader:** `.site` is `inert` during the intro; `role="status"` announces loading.
- **Carousel-like marquee:** duplicate group is `aria-hidden`; region has an accessible label.
- **Decorative layers:** auroras, canvas, grids, film grain, halo rings and mockup illustrations are `aria-hidden`.
- **Reduced motion:** covered in §7.
- **Contrast:** all body copy, buttons, chips, nav, footer and mockup text were chosen for AA-level contrast in their theme. Colour is never the only signal (copy success also changes text to “Copied!”; process state uses labels).
- **Targets:** icon buttons 36–40 px, CTA buttons min 46–54 px, mobile menu links large rows, copy buttons min 34 px.
- **Audit in QA:** zero unnamed buttons/links, zero images missing `alt`, no duplicate IDs, single `h1`.

---

## 11. SEO & metadata

- **Bilingual routes:** English at `/` (`index.html`) and Arabic at `/ar/` (`ar/index.html`), both built by Vite as a multi-page static site sharing one bundle. Each shell ships its own `lang`/`dir`, title, description, canonical (`https://ghawadi.com/` or `https://ghawadi.com/ar/`), `og:url`, `og:locale` and JSON-LD `WebPage`. `AppContext` keeps these in sync on in-page language switching.
- **Titles / descriptions:** keyword-led and length-conscious per language (`src/i18n.ts` `meta` + both HTML shells). English title: “Ghawadi — Web, Mobile App & Custom Software Development”.
- **Hreflang:** `en` → `/`, `ar` → `/ar/`, `x-default` → `/` in the HTML `<head>` of both shells and in `sitemap.xml` with `xhtml:link` alternates.
- **Open Graph / Twitter:** title, description, 1200×630 `og-image.png` (bilingual card generated from the corrected brand mark, Fontsource faces and neutral service chips — no product names), secure URL, dimensions/type/alt, locale `en_US` / `ar_AR` with `og:locale:alternate`.
- **JSON-LD graph:** `Organization` (`@id #organization`, names Ghawadi / غوادي, logo image, slogan, email, sales & support contact points, `sameAs` GitHub, `hasOfferCatalog` listing the three services as `Offer` → `Service`), `WebSite` (`#website`, bilingual `inLanguage`, publisher), and `WebPage` (`#webpage` / `/ar/#webpage`, `isPartOf`, `about`, `primaryImageOfPage`). Product names are intentionally omitted so they stay inside the Products section.
- **Crawl files:** `robots.txt` allows all, disallows `/healthz`, points to `sitemap.xml`; sitemap lists both language URLs with `hreflang` alternates and current `lastmod`; `llms.txt` gives assistants a concise services/contact summary; `5f1a98d921fe85f38646e0f17b15228e.txt` is the IndexNow key used to notify Bing/Yandex of URL changes. Unknown paths and missing assets return real 404s with a branded `noindex` 404 page; `www.ghawadi.com` 301s to `ghawadi.com`; `/ar` 301s to `https://ghawadi.com/ar/`; `/healthz` sends `X-Robots-Tag: noindex`.
- **Icons / PWA:** `favicon.svg`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `site.webmanifest` with `id`, categories, standalone display and midnight theme, generated from `brand/favicon.svg` via `npm run icons`.
- **Noscript:** Each shell renders a language-matched summary with `<h1>`, services list, contact emails and a link to the other language without JavaScript.
- **Build-time SSR prerender:** `npm run build` runs the client build, then a Vite SSR build of `src/entry-server.tsx`, then `scripts/prerender.mjs` renders `<App />` with `renderToString` for `en` and `ar` and injects the full markup into the `#root` of `dist/index.html` and `dist/ar/index.html` (the SSR output directory `dist-ssr/` is deleted afterwards). `main.tsx` calls `hydrateRoot` when `#root` has children (production) and `createRoot` otherwise (dev). `App` starts the intro in a client-only layout effect, `Header` defers the theme-dependent icon until after hydration, and no other component reads browser state during render — so hydration is clean for saved themes and both languages. The full page body, headings, services, products, process and contact content are present in the static HTML without JavaScript execution.

---

## 12. Build, caching & security

- **Build output:** `dist/index.html` (EN), `dist/ar/index.html` (AR) — both with prerendered body markup — hashed JS/CSS/fonts in `dist/assets`, root static files. Hashed assets are safe for immutable caching. `npm run build` = type-check → client build → SSR build (`dist-ssr/`) → prerender injection → cleanup.
- **Nginx routing & cache policy:**
  - `/index.html`, `/ar/`, `/ar/index.html`, `/404.html`: `expires -1` (`no-cache`) so new deployments are picked up.
  - `/` and `/ar/` serve their static shells; `/ar` redirects to `/ar/`; unknown paths return real `404`s with the branded `404.html` (no SPA fallback, since no client-side router exists).
  - `www.ghawadi.com` → 301 to `https://ghawadi.com`; `/healthz` returns `X-Robots-Tag: noindex`.
  - `/assets/*`: one year + a single `Cache-Control: public, max-age=31536000, immutable` header.
  - Root static assets (`svg`, `png`, `webmanifest`, `xml`, `txt`): seven days; the manifest is served explicitly as `application/manifest+json`.
  - Missing asset-like paths (`.js`, `.css`, fonts, maps) return real `404`s.
- **Compression:** gzip level 6 for text/CSS/JS/JSON/SVG/woff2 above 1 KB.
- **Security headers:** `Strict-Transport-Security` (one year, no `includeSubDomains`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal, `Cross-Origin-Opener-Policy: same-origin`, and a self-only CSP (`script-src/style-src 'self' 'unsafe-inline'` required by the inline theme bootstrap and Motion inline styles; `img-src 'self' data:` for the inlined SVG mark; `font-src 'self' data:` for the self-hosted faces plus tiny font subsets Vite inlines as data URIs; `connect-src 'self'`; `object-src 'none'`; `frame-ancestors 'self'`). No external requests exist to allow.
- **Health check:** `GET /healthz` → `200 ok` (Docker `HEALTHCHECK` + Coolify).
- **No runtime secrets/env:** static site; the only production concern is DNS/TLS and the Coolify deployment webhook.

---

## 13. Deployment topology

```text
GitHub (Ghawadi/website, main)
        │ push webhook / manual deploy
        ▼
Coolify (project: Ghawadi Website · environment: production)
        │ Dockerfile build pack
        ├─ stage 1: node:22-alpine → npm ci → npm run build
        └─ stage 2: nginx:1.27-alpine + nginx.conf + dist/
        ▼
Coolify proxy (Traefik, Let's Encrypt TLS)
        ▼
Cloudflare DNS (proxied) ──► ghawadi.com  +  www.ghawadi.com
```

- **Coolify application:** `ghawadi-website`, exposed port `80`, FQDN `https://ghawadi.com,https://www.ghawadi.com`, health check `/healthz`.
- **Rollbacks:** Coolify keeps previous images; redeploy any earlier deployment if required. No volumes or databases exist.
- **Local verification:** `docker build -t ghawadi-website . && docker run --rm -p 8080:80 ghawadi-website`.

---

## 14. Decisions & trade-offs

| Decision | Why | Trade-off |
| --- | --- | --- |
| Single page served at `/` and `/ar/` with build-time SSR | Instant, app-like language switch plus separate crawlable URLs, self-canonical shells, hreflang, localized static head/JSON-LD and fully prerendered EN/AR body markup with one deploy | Two HTML shells to keep in sync when head metadata changes; build runs an extra SSR pass; hydration must stay browser-state-safe |
| CSS custom properties instead of Tailwind | Exact control over the bespoke cinematic look and container-query mockups | More CSS to maintain; documented in STYLE.md |
| Code-drawn product mockups | Always sharp, theme-independent, localisable, no screenshot drift | Not a pixel-perfect live capture; illustrative recreations |
| Lenis smooth scrolling | Premium inertial feel that fits the film concept | Must manage scroll locking and anchor offsets; disabled when reduced motion is requested |
| `mailto:` contact | Zero backend, zero spam surface, immediate action | Depends on the visitor having a configured mail client |
| Self-hosted Fontsource faces | Privacy, performance, offline-safe build | ~20 font files in `dist/assets` (only needed subsets download due to unicode-range) |
| Tahbeer mockup always Arabic, Maydan localised | Mirrors each product’s identity | Tahbeer preview has Arabic UI even for English visitors (deliberate: “Arabic-first”) |
| Inline scenes per chapter on mobile | Avoids sticky media obscuring active text | Slightly taller mobile process section; desktop keeps the cinematic monitor |
| Session-scoped preloader | First impressions without annoying repeat visits | Replays in a new tab/session |
| Product names only in Products | Keeps hero, support card, footer, JSON-LD and OG focused on Ghawadi’s brand and avoids implying support is limited to two products | Support card is more generic; products are discovered through the Products section/nav |
| Brand sources under `brand/` + generated `public/` icons | Prevents duplicate/edited marks drifting and documents the inverted-Y source transform | Asset changes require running `npm run icons` / `npm run og` |

### Possible next steps

- Add privacy-friendly, cookieless analytics behind an explicit consent-free configuration.
- Add dedicated Arabic/English service pages if deeper organic search coverage is needed.
- Wire automated Playwright visual regression snapshots into CI.
- Add a privacy policy page if analytics or a contact backend is introduced later.

---

## 15. Document maintenance

Update this file when changing section order, intro/smooth-scroll behaviour, runtime dependencies, form/contact flows, accessibility mechanics, hosting topology, or caching/security headers. Update [STYLE.md](STYLE.md) whenever tokens, typography, components or motion values change.
