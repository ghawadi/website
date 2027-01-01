# Ghawadi · غوادي — Landing Page

The official bilingual (Arabic / English), cinematic marketing website for **Ghawadi (غوادي)** — a technology company building web and mobile applications, custom software (ERP & CRM), and UI/UX experiences.

**Live:** [ghawadi.com](https://ghawadi.com) · **Repository:** [github.com/Ghawadi/website](https://github.com/Ghawadi/website)

> Creative direction: **Lights. Camera. Code.** The page is structured like a short film — a title card, a manifesto, three disciplines, two flagship products, four acts of process, and a closing invitation.

- [DESIGN.md](DESIGN.md) — architecture, narrative, motion system, i18n/RTL, accessibility, SEO, deployment.
- [STYLE.md](STYLE.md) — visual design system: brand, tokens, typography, components, motion and bilingual rules.

---

## Highlights

- **Fully bilingual, properly RTL, separately indexable** — every headline, paragraph, aria-label and email subject is translated in [`src/i18n.ts`](src/i18n.ts). English lives at `/` and Arabic at `/ar/` (built from `ar/index.html`), each with its own `<html lang>` / `<html dir>`, title, description, canonical, Open Graph locale, JSON-LD `WebPage` and `hreflang` alternates. Switching language updates the URL in place, swaps self-hosted Arabic typefaces and mirrors logical layouts. Western digits (`0-9`) are used consistently in both languages.
- **Light & dark themes** — token-driven palettes with an inline, pre-paint theme bootstrap (no flash), system-preference default, persisted choice and animated toggles. Product previews remain dark “screens” in both themes for cinematic contrast.
- **Cinematic motion** — a 1.5 s title-card preloader, masked word-by-word headline reveals, interactive constellation canvas, pointer-tilted 3D workspace, scroll-scrubbed manifesto, animated service dioramas, count-up stats, a sticky four-act process “monitor” (with inline scenes on mobile), parallax product showcases and a particle finale. All motion respects `prefers-reduced-motion`.
- **Product showcases — only in “Our products”** — bespoke, code-drawn previews for Ghawadi’s two products:
  - **Tahbeer (تحبير)** — Arabic-first curated Islamic vocal audio platform · [tahbeer.ghawadi.com](https://tahbeer.ghawadi.com)
  - **Maydan (ميدان)** — bilingual classroom quiz-battle arena · [maydan.ghawadi.com](https://maydan.ghawadi.com)
  - Product names appear only inside the `#products` section — never in the hero, support card, footer, structured data or social card.
- **Conversion-ready contact** — project and support email cards (`contact@ghawadi.com`, `support@ghawadi.com`), copy-to-clipboard with fallback, pre-filled `mailto:` links, topic shortcuts for web/mobile apps, custom software and UI/UX, plus generic support help topics (“Account & access”, “Technical questions”, “Feature guidance”) that avoid naming products.
- **Correct logo & organised brand assets** — the original SVG’s inverted-Y transform is applied correctly, so the mark matches the reference artwork (spark top-right, cloud/code stroke bottom-left, cyan “C” on the right). All sources live in [`brand/`](brand/), generated web icons/OG live in `public/`, and React imports the mark directly from `brand/logo-mark.svg`.
- **Fast static delivery** — Vite multi-page production build with **build-time SSR prerendering** of the full English and Arabic React markup into `dist/index.html` and `dist/ar/index.html` (hydrated by the same bundle), self-hosted Fontsource faces, multi-stage Docker image serving via Nginx with gzip, immutable asset caching, strict cache policy for HTML, security headers, CSP and a `/healthz` probe.
- **Accessible & discoverable** — skip link, keyboard-friendly focus states, semantic landmarks, focus isolation for the mobile menu, reduced-motion support, dynamic page title/description, Open Graph/Twitter cards, generated OG image, JSON-LD `Organization` + `WebSite` + `WebPage` graph with a service catalog, bilingual `hreflang` alternates, XML sitemap, robots, `llms.txt`, noindex branded 404 page and web app manifest.

---

## Tech stack

| Layer | Choice | Notes |
| --- | --- | --- |
| UI | **React 19** + **TypeScript 5.9** | Strict typing, function components, context for language/theme |
| Build | **Vite 8** + `@vitejs/plugin-react` | Multi-page client build + SSR prerender (`src/entry-server.tsx`, `scripts/prerender.mjs`) → `dist/index.html` (EN) + `dist/ar/index.html` (AR) with full static body, hydrated on load |
| Motion | **motion 12** (`motion/react`) | Variants, scroll-linked transforms, `AnimatePresence`, spring tilt |
| Smooth scroll | **Lenis 1.3** | Inertia on wheel devices; native touch; anchors offset for the fixed header |
| Icons | **lucide-react** | Tree-shaken; the GitHub mark and four-point brand spark are inline SVGs |
| Type | **Fontsource** self-hosted | Space Grotesk (display, EN), Manrope (body, EN), Alexandria (display, AR), IBM Plex Sans Arabic (body, AR) |
| Runtime | **Nginx 1.27 Alpine** | Static files, `/ar/` route, real 404s, www→apex redirect, gzip, cache & security headers |
| Container | **Docker** multi-stage | `node:22-alpine` build → `nginx:1.27-alpine` runtime |
| Hosting | **Coolify** | GitHub → Dockerfile build pack → Traefik TLS at `ghawadi.com` |
| Tooling | `playwright-core`, `sharp` (dev only) | Visual QA with local Edge and asset/OG generation |

---

## Quick start

Requirements: **Node.js 22+** (Vite 8 requires 22.12+ or 20.19+) and npm.

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + client build + SSR prerender → dist/
npm run preview    # serve the production build at http://127.0.0.1:4173
npm run typecheck  # tsc --noEmit
npm run icons      # brand/favicon.svg → public/favicon.svg + PNG icons
npm run og         # regenerate public/og-image.png (needs `npm run preview` running; set BROWSER_PATH if Chrome/Edge isn't auto-detected)
```

> The social card and raster icons in `public/` are committed, so neither `sharp` nor a local browser is needed for normal development, builds or deployment. They are only used when regenerating assets.

No environment variables are required — the site is fully static and has no backend or third-party runtime calls.

---

## Project structure

```text
.
├── index.html                  # EN shell: SEO/OG meta, hreflang, JSON-LD, pre-paint bootstrap
├── ar/index.html               # AR shell: Arabic meta/JSON-LD, RTL bootstrap, same app bundle
├── brand/                      # Brand identity sources (not shipped as-is)
│   ├── logo.jpeg               # Original raster reference
│   ├── logo.svg                # Original vector export (inverted-Y transform documented)
│   ├── logo-mark.svg           # Corrected transparent gradient mark imported by React
│   ├── favicon.svg             # Midnight tile source for favicon / app icons
│   └── README.md
├── public/                     # Generated / crawlable web assets
│   ├── favicon.svg, icon-192.png, icon-512.png, apple-touch-icon.png
│   ├── og-image.png            # 1200×630 bilingual social card (no product names)
│   ├── 404.html                # Branded noindex not-found page
│   ├── site.webmanifest, robots.txt, sitemap.xml, llms.txt
│   └── 5f1a98d921fe85f38646e0f17b15228e.txt   # IndexNow key (Bing/Yandex instant indexing)
├── scripts/
│   ├── generate-icons.mjs      # sharp: brand/favicon.svg → public icons
│   ├── generate-og.mjs         # Renders the bilingual OG card from brand mark + Fontsource faces
│   └── prerender.mjs           # Injects SSR markup (`entry-server.tsx`) into both built HTML shells
├── src/
│   ├── App.tsx                 # Intro phase, smooth scroll lifecycle, section composition
│   ├── entry-server.tsx        # Build-time SSR entry: renderToString(<App />) per language
│   ├── main.tsx                # Fontsource imports, Lenis CSS, global styles, hydration / providers
│   ├── i18n.ts                 # All EN/AR copy + contacts + URLs (single source of truth)
│   ├── context/AppContext.tsx  # Language, direction, theme, metadata sync, persistence
│   ├── lib/
│   │   ├── smoothScroll.ts     # Lenis singleton, lock/unlock, anchor + center scrolling
│   │   └── text.tsx            # *accent* parser, word tokenizer, rich inline renderer
│   ├── styles/
│   │   ├── index.css           # Imports the layers below
│   │   ├── tokens.css          # Theme + typography design tokens
│   │   ├── base.css            # Reset, buttons, headings, preloader, atmosphere, a11y
│   │   ├── header.css          # Header, controls, mobile overlay menu
│   │   ├── hero.css            # Hero scene + workspace stage (no product phone)
│   │   ├── mockups.css         # Tahbeer + Maydan previews (used only in Products)
│   │   ├── sections-a.css      # Marquee, manifesto, service cards + scenes
│   │   ├── sections-b.css      # Products, stats, process monitor + scenes
│   │   ├── sections-c.css      # Contact finale, support topics + section responsive rules
│   │   └── footer.css          # Four-column footer
│   └── components/
│       ├── Preloader.tsx       # Title-card intro with progress counter
│       ├── Header.tsx          # Fixed nav, active section, controls, mobile menu
│       ├── Hero.tsx / HeroStage.tsx
│       ├── ParticleField.tsx   # Canvas constellation, twinkle & shooting stars
│       ├── AmbientGlow.tsx     # Pointer-trailing spotlight
│       ├── Marquee.tsx, SplitText.tsx, Reveal.tsx, SectionHeading.tsx, Icons.tsx
│       ├── Manifesto.tsx       # Scroll-scrubbed word illumination
│       ├── Services.tsx        # Three cards with bespoke animated dioramas
│       ├── Products.tsx        # Alternating product stories + parallax stages
│       ├── TahbeerMockup.tsx, MaydanMockup.tsx
│       ├── Stats.tsx           # Count-up band
│       ├── Process.tsx         # Four-act sticky monitor / inline mobile cards
│       ├── Contact.tsx         # Project + generic support cards, copy, mailto topics
│       └── Footer.tsx          # Brand, Explore, Services, Connect (no product names)
├── Dockerfile, nginx.conf, .dockerignore
├── DESIGN.md, STYLE.md, README.md
└── package.json, package-lock.json, tsconfig.json, vite.config.ts
```

---

## Editing content

All copy lives in **`src/i18n.ts`** as `en` and `ar` objects with an identical shape (`Copy`). To change wording, edit both dictionaries. Special syntax:

- `*highlighted phrase*` renders with the brand gradient (used in headings, manifesto, product/contact copy).
- `\n` inside heading strings forces a line break (e.g. hero title lines).
- Product names, URLs, emails and external links are constants or fields in the same file. Keep product names confined to `products.items` and the Products section; the support card uses `contact.support.topics` for generic help subjects and the footer has no products column.
- To change the brand mark, edit the sources under `brand/` (never mirror/flip the mark), then run `npm run icons`; React imports `brand/logo-mark.svg` directly. Run `npm run og` after brand/chip changes.

Colours, spacing, type and component rules are documented in [STYLE.md](STYLE.md). Logo sources and orientation rules are in [brand/README.md](brand/README.md).

---

## Deployment

The repository ships everything Coolify needs:

1. **Dockerfile** — builds with Node 22, serves `dist/` with Nginx 1.27. Exposes port **80**. Health check: `GET /healthz` → `200 ok`.
2. **Nginx** — gzip, `/` and `/ar/` static shells, branded 404s for unknown paths, `www.ghawadi.com` → `ghawadi.com` 301, `no-cache` for HTML, one-year immutable caching for `/assets/*`, seven-day caching for root static files, CSP, HSTS and hardening headers.
3. **Coolify application** — project **Ghawadi Website**, environment **production**, Dockerfile build pack, domains `https://ghawadi.com` (primary) and `https://www.ghawadi.com`.

```bash
# Local container verification
docker build -t ghawadi-website .
docker run --rm -p 8080:80 ghawadi-website
# → http://127.0.0.1:8080
```

**Production:** pushes to `main` on [`Ghawadi/website`](https://github.com/Ghawadi/website) trigger a Coolify deployment. TLS is terminated by Coolify’s proxy; Cloudflare manages DNS for `ghawadi.com` / `www.ghawadi.com` with proxying enabled.

---

## QA checklist

- `npm run build` passes (TypeScript strict + Vite production build).
- Visual QA across **1440 / 1024 / 768 / 390 / 320 px**, light and dark themes, English and Arabic RTL — no horizontal overflow.
- Interactions: theme toggle, language toggle, mobile menu (open, anchor navigation, inert background, Escape), process progress buttons, copy-to-clipboard, Lenis anchor offsets, external product links in Products.
- Content rules: Tahbeer / Maydan / تحبير / ميدان absent from all page text outside `#products`, metadata, JSON-LD and OG image; support card shows generic help topics; logo matches `brand/logo.jpeg` orientation (not flipped/mirrored).
- Reduced-motion mode skips the preloader and reveals all content immediately without transforms.
- SEO: `/ar/` renders Arabic with `lang="ar" dir="rtl"`, self-referencing canonical and Arabic title/description; language toggle updates URL, canonical and OG tags; `hreflang` alternates and sitemap include both `/` and `/ar/`; JSON-LD parses cleanly in both shells; `?` / unknown paths return 404 with `noindex`.
- Prerender & hydration: `npm run build` contains full English/Arabic page markup in `dist/index.html` and `dist/ar/index.html` without JS; browser hydration logs no console errors/warnings in EN/AR, dark/light saved themes; first-visit intro still plays; Arabic-preferring visitors to `/` are redirected to `/ar/` before paint.
- Post-deploy: `/healthz` → 200 with `X-Robots-Tag: noindex`, `/healthz` disallowed in robots, HTML headers (`Cache-Control: no-cache`, CSP with `font-src 'self' data:`, HSTS), single immutable Cache-Control on `/assets/*`, manifest MIME, `/does-not-exist.js` and `/does-not-exist` → 404, `https://www.ghawadi.com` → 301 `https://ghawadi.com/`, TLS certificate, OG image, `/llms.txt`, sitemap/robots.

---

## Contact

- Projects & partnerships: **contact@ghawadi.com**
- Product support: **support@ghawadi.com**
- GitHub: [github.com/ghawadi](https://github.com/ghawadi)

© 2026 Ghawadi. All rights reserved.
