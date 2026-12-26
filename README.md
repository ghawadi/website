# Ghawadi · غوادي — Landing Page

The official bilingual (Arabic / English), cinematic marketing website for **Ghawadi (غوادي)** — a technology company building web and mobile applications, custom software (ERP & CRM), and UI/UX experiences.

**Live:** [ghawadi.com](https://ghawadi.com) · **Repository:** [github.com/Ghawadi/website](https://github.com/Ghawadi/website)

> Creative direction: **Lights. Camera. Code.** The page is structured like a short film — a title card, a manifesto, three disciplines, two flagship products, four acts of process, and a closing invitation.

- [DESIGN.md](DESIGN.md) — architecture, narrative, motion system, i18n/RTL, accessibility, SEO, deployment.
- [STYLE.md](STYLE.md) — visual design system: brand, tokens, typography, components, motion and bilingual rules.

---

## Highlights

- **Fully bilingual, properly RTL** — every headline, paragraph, aria-label and email subject is translated in [`src/i18n.ts`](src/i18n.ts). Switching to Arabic updates `<html lang>` / `<html dir>`, swaps self-hosted Arabic typefaces, mirrors logical layouts and localises metadata. Western digits (`0-9`) are used consistently in both languages.
- **Light & dark themes** — token-driven palettes with an inline, pre-paint theme bootstrap (no flash), system-preference default, persisted choice and animated toggles. Product previews remain dark “screens” in both themes for cinematic contrast.
- **Cinematic motion** — a 1.5 s title-card preloader, masked word-by-word headline reveals, interactive constellation canvas, pointer-tilted 3D workspace, scroll-scrubbed manifesto, animated service dioramas, count-up stats, a sticky four-act process “monitor” (with inline scenes on mobile), parallax product showcases and a particle finale. All motion respects `prefers-reduced-motion`.
- **Product showcases** — bespoke, code-drawn previews for Ghawadi’s two products:
  - **Tahbeer (تحبير)** — Arabic-first curated Islamic vocal audio platform · [tahbeer.ghawadi.com](https://tahbeer.ghawadi.com)
  - **Maydan (ميدان)** — bilingual classroom quiz-battle arena · [maydan.ghawadi.com](https://maydan.ghawadi.com)
- **Conversion-ready contact** — project and support email cards (`contact@ghawadi.com`, `support@ghawadi.com`), copy-to-clipboard with fallback, pre-filled `mailto:` links and topic shortcuts for web/mobile apps, custom software and UI/UX.
- **Fast static delivery** — Vite production build, self-hosted Fontsource faces, multi-stage Docker image serving via Nginx with gzip, immutable asset caching, strict cache policy for HTML, security headers, CSP and a `/healthz` probe.
- **Accessible & discoverable** — skip link, keyboard-friendly focus states, semantic landmarks, focus isolation for the mobile menu, reduced-motion support, dynamic page title/description, Open Graph/Twitter cards, generated OG image, JSON-LD `Organization`, sitemap, robots and web app manifest.

---

## Tech stack

| Layer | Choice | Notes |
| --- | --- | --- |
| UI | **React 19** + **TypeScript 5.9** | Strict typing, function components, context for language/theme |
| Build | **Vite 8** + `@vitejs/plugin-react` | Static SPA build to `dist/` |
| Motion | **motion 12** (`motion/react`) | Variants, scroll-linked transforms, `AnimatePresence`, spring tilt |
| Smooth scroll | **Lenis 1.3** | Inertia on wheel devices; native touch; anchors offset for the fixed header |
| Icons | **lucide-react** | Tree-shaken; the GitHub mark and four-point brand spark are inline SVGs |
| Type | **Fontsource** self-hosted | Space Grotesk (display, EN), Manrope (body, EN), Alexandria (display, AR), IBM Plex Sans Arabic (body, AR) |
| Runtime | **Nginx 1.27 Alpine** | Static files, SPA fallback, gzip, cache & security headers |
| Container | **Docker** multi-stage | `node:22-alpine` build → `nginx:1.27-alpine` runtime |
| Hosting | **Coolify** | GitHub → Dockerfile build pack → Traefik TLS at `ghawadi.com` |
| Tooling | `playwright-core`, `sharp` (dev only) | Visual QA with local Edge and asset/OG generation |

---

## Quick start

Requirements: **Node.js 22+** (Vite 8 requires 22.12+ or 20.19+) and npm.

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build at http://127.0.0.1:4173
npm run typecheck  # tsc --noEmit
npm run og         # regenerate public/og-image.png (needs `npm run preview` running; set BROWSER_PATH if Chrome/Edge isn't auto-detected)
```

> The social card and raster icons in `public/` are committed, so neither `sharp` nor a local browser is needed for normal development, builds or deployment. They are only used when regenerating assets.

No environment variables are required — the site is fully static and has no backend or third-party runtime calls.

---

## Project structure

```text
.
├── index.html                  # SEO/OG meta, JSON-LD, pre-paint theme + language bootstrap
├── public/
│   ├── favicon.svg             # Brand mark on a rounded midnight tile
│   ├── logo-mark.svg           # Transparent gradient mark (also bundled into React)
│   ├── apple-touch-icon.png, icon-192.png, icon-512.png
│   ├── og-image.png            # 1200×630 social card, bilingual
│   ├── site.webmanifest, robots.txt, sitemap.xml
├── scripts/
│   └── generate-og.mjs         # Renders the bilingual OG card from live build assets
├── src/
│   ├── App.tsx                 # Intro phase, smooth scroll lifecycle, section composition
│   ├── main.tsx                # Fontsource imports, Lenis CSS, global styles, providers
│   ├── i18n.ts                 # All EN/AR copy + contacts + URLs (single source of truth)
│   ├── context/AppContext.tsx  # Language, direction, theme, metadata sync, persistence
│   ├── lib/
│   │   ├── smoothScroll.ts     # Lenis singleton, lock/unlock, anchor + center scrolling
│   │   └── text.tsx            # *accent* parser, word tokenizer, rich inline renderer
│   ├── assets/logo-mark.svg
│   ├── styles/
│   │   ├── index.css           # Imports the layers below
│   │   ├── tokens.css          # Theme + typography design tokens
│   │   ├── base.css            # Reset, buttons, headings, preloader, atmosphere, a11y
│   │   ├── header.css          # Header, controls, mobile overlay menu
│   │   ├── hero.css            # Hero scene + workspace / phone stage
│   │   ├── mockups.css         # Tahbeer + Maydan product previews (container queries)
│   │   ├── sections-a.css      # Marquee, manifesto, service cards + scenes
│   │   ├── sections-b.css      # Products, stats, process monitor + scenes
│   │   ├── sections-c.css      # Contact finale + section responsive rules
│   │   └── footer.css          # Footer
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
│       ├── Contact.tsx         # Project + support cards, copy, mailto topics
│       └── Footer.tsx
├── Dockerfile, nginx.conf, .dockerignore
├── DESIGN.md, STYLE.md, README.md
└── package.json, tsconfig.json, vite.config.ts
```

---

## Editing content

All copy lives in **`src/i18n.ts`** as `en` and `ar` objects with an identical shape (`Copy`). To change wording, edit both dictionaries. Special syntax:

- `*highlighted phrase*` renders with the brand gradient (used in headings, manifesto, product/contact copy).
- `\n` inside heading strings forces a line break (e.g. hero title lines).
- Product names, URLs, emails and external links are constants or fields in the same file.

To change the brand mark, replace `logo.svg`-derived paths in `src/assets/logo-mark.svg` and `public/logo-mark.svg`, then regenerate raster icons (`favicon.svg` → `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`). Colours, spacing, type and component rules are documented in [STYLE.md](STYLE.md).

---

## Deployment

The repository ships everything Coolify needs:

1. **Dockerfile** — builds with Node 22, serves `dist/` with Nginx 1.27. Exposes port **80**. Health check: `GET /healthz` → `200 ok`.
2. **Nginx** — gzip, SPA fallback to `/index.html`, `no-cache` for HTML, one-year immutable caching for `/assets/*`, seven-day caching for root static files, CSP and hardening headers.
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
- Interactions: theme toggle, language toggle, mobile menu (open, anchor navigation, inert background, Escape), process progress buttons, copy-to-clipboard, Lenis anchor offsets, external product links.
- Reduced-motion mode skips the preloader and reveals all content immediately without transforms.
- Post-deploy: `/healthz`, HTML headers (`Cache-Control: no-cache`, CSP), hashed asset caching, `https://ghawadi.com` and `https://www.ghawadi.com`, TLS certificate, OG image, sitemap/robots.

---

## Contact

- Projects & partnerships: **contact@ghawadi.com**
- Product support (Tahbeer / Maydan): **support@ghawadi.com**
- GitHub: [github.com/ghawadi](https://github.com/ghawadi)

© 2026 Ghawadi. All rights reserved.
