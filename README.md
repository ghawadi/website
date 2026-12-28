# Ghawadi · غوادي — Landing Page

The official bilingual (Arabic / English), cinematic marketing website for **Ghawadi (غوادي)** — a technology company building web and mobile applications, custom software (ERP & CRM), and UI/UX experiences.

**Live:** [ghawadi.com](https://ghawadi.com) · **Repository:** [github.com/Ghawadi/website](https://github.com/Ghawadi/website)

> Creative direction: **Lights. Camera. Code.** The whole page behaves like a short film — a studio title card, a 35mm capability strip, a pinned projector-lit manifesto, scene slates, a sticky “premiere” product stack, a four-act process monitor, a closing credits-style contact finale, and a real 23-second in-browser film you can watch from the hero.

- [DESIGN.md](DESIGN.md) — architecture, narrative, film player, motion system, i18n/RTL, accessibility, SEO, deployment.
- [STYLE.md](STYLE.md) — visual design system: brand, tokens, typography, components, film grammar, motion and bilingual rules.
- [brand/README.md](brand/README.md) — logo sources, corrected orientation and asset-generation rules.

---

## Highlights

- **The Ghawadi Film (00:23)** — a five-scene, code-driven brand short (Spark → Design → Build → Launch → Finale) that plays in a full-screen cinematic player with letterboxing, REC/scene HUD, crossfades, flash cuts, progress bar, timecode, pause/replay, keyboard support, focus trap and a finale CTA that closes the player and scrolls to contact. No video file is downloaded; every scene is animated DOM/CSS/Motion with reduced-motion handling. Open it from **Watch the film** in the hero.
- **Cinematic scroll direction** — enhanced studio title-card preloader (studio presents line, orbit rings, REC/REEL HUD, aperture-shutter exit), film-strip marquee with sprocket holes, pinned manifesto “Scene 01” with projector beams, slow film reel, corner brackets and word-by-word illumination, numbered scene slates on every section, a fixed **Now Showing** cinema HUD with chapter + timecode, a sticky premiere product stack (large desktops), and the film-style four-act process monitor.
- **Fully bilingual, properly RTL** — every headline, paragraph, film scene, aria-label and email subject is translated in [`src/i18n.ts`](src/i18n.ts). Arabic switches `<html lang/dir>`, Arabic display/body typefaces, mirrored layouts, RTL-aware progress bars, bidi-safe timecodes and localised metadata. Western digits (`0-9`) are used in both languages.
- **Light & dark themes** — token-driven palettes with a pre-paint theme bootstrap (no flash), system-preference default, persisted choice and animated toggles. Product stages, the film strip, the film player and the cinema HUD stay dark “screens” in both themes.
- **Services & products** — three service cards with bespoke animated dioramas; two flagship products presented as premieres with faithful code-drawn previews:
  - **Tahbeer (تحبير)** — Arabic-first curated Islamic vocal audio platform · [tahbeer.ghawadi.com](https://tahbeer.ghawadi.com)
  - **Maydan (ميدان)** — bilingual classroom quiz-battle arena · [maydan.ghawadi.com](https://maydan.ghawadi.com)
  - Product names appear **only** inside the “Our products” section (`#products`); the hero, contact and footer intentionally stay product-agnostic (the support card offers generic help topics instead).
- **Correct logo, organised brand assets** — the original logo’s inverted-Y SVG transform is now applied correctly, so the mark matches the reference artwork (spark top-right, cloud/code stroke bottom-left, cyan “C” on the right). All brand sources live in [`brand/`](brand/), while generated web icons and the OG image live in `public/`.
- **Conversion-ready contact** — project and support email cards (`contact@ghawadi.com`, `support@ghawadi.com`), copy-to-clipboard with fallback, prefilled `mailto:` links, ready-made project topics and generic support topics. A production credit and bilingual signature close the page like end credits.
- **Fast static delivery** — Vite production build, self-hosted Fontsource faces, multi-stage Docker image serving via Nginx with gzip, immutable asset caching, strict HTML cache policy, security headers, CSP and `/healthz`.
- **Accessible & discoverable** — skip link, semantic landmarks, keyboard-friendly focus states, focus management for the mobile menu and film player, reduced-motion support, dynamic title/description, Open Graph/Twitter cards, regenerated bilingual OG image, JSON-LD `Organization`, sitemap, robots and web app manifest.

---

## Tech stack

| Layer | Choice | Notes |
| --- | --- | --- |
| UI | **React 19** + **TypeScript 5.9** | Strict typing, function components, context for language/theme |
| Build | **Vite 8** + `@vitejs/plugin-react` | Static SPA build to `dist/` |
| Motion | **motion 12** (`motion/react`) | Variants, scroll-linked function transforms, `AnimatePresence`, spring tilt |
| Smooth scroll | **Lenis 1.3** | Inertia on wheel devices; native touch; 84 px anchor offset via the fixed header |
| Icons | **lucide-react** | Tree-shaken; GitHub mark, brand spark, cursors and film visuals are inline SVG/CSS |
| Type | **Fontsource** self-hosted | Space Grotesk (display, EN), Manrope (body, EN), Alexandria (display, AR), IBM Plex Sans Arabic (body, AR) |
| Runtime | **Nginx 1.27 Alpine** | Static files, SPA fallback, gzip, cache, MIME and security headers |
| Container | **Docker** multi-stage | `node:22-alpine` build → `nginx:1.27-alpine` runtime |
| Hosting | **Coolify** | GitHub → Dockerfile build pack → Traefik TLS at `ghawadi.com` / `www.ghawadi.com` |
| Dev tooling | `sharp`, `playwright-core` | Icon export and OG card render; visual/functional QA with local Edge/Chrome |

The film player adds no video assets and no runtime network calls — it is a React state machine (`src/components/FilmModal.tsx`) driving CSS keyframe scenes and a rAF master clock (`src/lib/film.ts`).

---

## Quick start

Requirements: **Node.js 22+** (Vite 8 requires 22.12+ or 20.19+) and npm.

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build at http://127.0.0.1:4173
npm run typecheck  # tsc --noEmit
npm run icons      # brand/favicon.svg → public/favicon.svg + PNG icons
npm run og         # regenerate public/og-image.png (needs `npm run preview` running; BROWSER_PATH optional)
```

No environment variables are required — the site is fully static and has no backend or third-party runtime calls.

> The social card and raster icons in `public/` are committed, so neither `sharp` nor a local browser is needed for normal development, builds or deployment. They are only used when regenerating assets.

---

## Project structure

```text
.
├── index.html                  # SEO/OG meta, JSON-LD, pre-paint theme + language bootstrap
├── brand/                      # Brand source identity — not shipped as-is
│   ├── logo.jpeg               # Original raster reference
│   ├── logo.svg                # Original vector export (inverted-Y transform documented)
│   ├── logo-mark.svg           # Corrected transparent gradient mark imported by React
│   ├── favicon.svg             # Midnight tile source for favicon / app icons
│   └── README.md
├── public/                     # Generated / crawlable web assets
│   ├── favicon.svg, icon-192.png, icon-512.png, apple-touch-icon.png
│   ├── og-image.png            # 1200×630 bilingual film-themed social card
│   └── site.webmanifest, robots.txt, sitemap.xml
├── scripts/
│   ├── generate-icons.mjs      # sharp: brand/favicon.svg → public icons
│   └── generate-og.mjs         # Playwright: renders the OG card from brand mark + Fontsource faces
├── src/
│   ├── App.tsx                 # Intro phase, film state, smooth-scroll lifecycle, composition
│   ├── main.tsx                # Fontsource imports, Lenis CSS, global styles, providers
│   ├── i18n.ts                 # EN/AR copy, film scenes, contacts + URLs
│   ├── context/AppContext.tsx  # Language, direction, theme, metadata sync, persistence
│   ├── lib/
│   │   ├── smoothScroll.ts     # Lenis singleton, lock/unlock, anchor + centre scrolling
│   │   ├── film.ts             # Film timing constants + timecode formatting
│   │   ├── useMediaQuery.ts    # SSR-safe matchMedia hook (pinning / stacking / film layout)
│   │   └── text.tsx            # *accent* parser, word tokenizer, rich inline renderer
│   ├── styles/
│   │   ├── index.css           # Imports the layers below
│   │   ├── tokens.css          # Theme + typography design tokens
│   │   ├── base.css            # Reset, buttons, headings, slates, preloader, atmosphere, a11y
│   │   ├── header.css          # Header, controls, mobile overlay menu
│   │   ├── hero.css            # Hero scene + workspace stage (no product phone)
│   │   ├── mockups.css         # Tahbeer + Maydan previews (used only in Products)
│   │   ├── sections-a.css      # Film-strip marquee, pinned manifesto, service cards + scenes
│   │   ├── sections-b.css      # Products, premiere stack, stats, process monitor + scenes
│   │   ├── sections-c.css      # Contact finale, support topics, credits + responsive rules
│   │   ├── footer.css          # Four-column footer
│   │   └── film.css            # The Ghawadi Film player, 5 scenes + Cinema HUD
│   └── components/
│       ├── Preloader.tsx       # Studio title card with shutter exit
│       ├── Header.tsx          # Fixed nav, active section, controls, mobile menu
│       ├── Hero.tsx / HeroStage.tsx
│       ├── FilmModal.tsx       # 23-second in-browser film player (5 scenes, controls, focus trap)
│       ├── CinemaHud.tsx       # Fixed “Now showing” chapter + runtime HUD
│       ├── ParticleField.tsx   # Canvas constellation, twinkle & shooting stars
│       ├── AmbientGlow.tsx     # Pointer-trailing spotlight
│       ├── Marquee.tsx, SplitText.tsx, Reveal.tsx, SectionHeading.tsx, Icons.tsx
│       ├── Manifesto.tsx       # Pinned Scene 01 with projector beams + word illumination
│       ├── Services.tsx        # Three cards with bespoke animated dioramas
│       ├── Products.tsx        # Premiere product stories + sticky stack + parallax stages
│       ├── TahbeerMockup.tsx, MaydanMockup.tsx
│       ├── Stats.tsx           # Count-up band
│       ├── Process.tsx         # Four-act sticky monitor / inline mobile cards
│       ├── Contact.tsx         # Project + generic support cards, copy, mailto topics, credits
│       └── Footer.tsx          # Brand, Explore, Services, Connect (no product names)
├── Dockerfile, nginx.conf, .dockerignore
├── DESIGN.md, STYLE.md, README.md
└── package.json, package-lock.json, tsconfig.json, vite.config.ts
```

---

## Editing content

All copy lives in **`src/i18n.ts`** as `en` and `ar` objects with an identical shape (`Copy`). To change wording, edit both dictionaries. Special syntax and conventions:

- `*highlighted phrase*` renders with the brand gradient (headings, manifesto, product/contact copy and film scene titles).
- `\n` inside heading strings forces a line break (e.g. hero title lines).
- **Film scenes:** edit `film.scenes` in both languages. Scene duration is `FILM_SCENE_MS = 4600` in `src/lib/film.ts` (5 × 4.6 s = 23 s, formatted automatically in the hero button, player timecode and OG copy). Available visual ids: `spark`, `design`, `build`, `launch`, `finale`.
- **Product names:** keep Tahbeer / Maydan references inside `products.items` and the Products section only. Support copy uses `contact.support.topics`; footer deliberately has no product column.
- **Logo:** replace/edit sources under `brand/` (never mirror the mark) and run `npm run icons`; run `npm run og` after brand or hero copy changes.

Colours, spacing, type and component rules are documented in [STYLE.md](STYLE.md).

---

## Deployment

The repository ships everything Coolify needs:

1. **Dockerfile** — builds with Node 22 (`npm ci` + `npm run build`), serves `dist/` with Nginx 1.27. Exposes port **80**. Health check: `GET /healthz` → `200 ok`.
2. **Nginx** — gzip, SPA fallback to `/index.html`, `no-cache` for HTML, one-year immutable caching for `/assets/*` (single Cache-Control header), seven-day caching for root static files, explicit `application/manifest+json` for the manifest, real `404`s for missing asset-like paths, CSP and hardening headers (`font-src 'self' data:` covers Vite-inlined font subsets).
3. **Coolify application** — project **Ghawadi Website**, environment **production**, Dockerfile build pack, domains `https://ghawadi.com` (primary) and `https://www.ghawadi.com`. Every push to `main` triggers a webhook deployment.

```bash
# Local container verification (Docker daemon required)
docker build -t ghawadi-website .
docker run --rm -p 8080:80 ghawadi-website
# → http://127.0.0.1:8080
```

TLS is terminated by Coolify’s proxy; Cloudflare manages DNS for both hostnames (A records already point to the server’s public address).

---

## QA checklist

- `npm run build` passes (TypeScript strict + Vite production build).
- Visual QA across **320 / 360 / 390 / 430 / 768 / 820 / 1024 / 1280 / 1440 / 1920 px**, light and dark themes, English and Arabic RTL — no horizontal overflow.
- Film player: open from hero, autoplay all five scenes, pause/play, replay, progress/timecode, finale “Start your project” → closes and lands contact at 84 px, Escape closes, focus returns to trigger, body scroll locked and `.site` inert while open, mobile layout hides non-finale visuals, reduced-motion opens the static finale.
- Page interactions: theme toggle, language toggle, mobile menu (open, anchor navigation, inert background, Escape), Lenis anchor offsets (84 px), process progress buttons, copy-to-clipboard, product links, brand → top, skip link.
- Cinematic layers: preloader title card + shutter exit, film-strip marquee, pinned manifesto word illumination (desktop) / normal flow (mobile + reduced motion), Cinema HUD chapter/timecode + hide before contact, sticky product stack on large desktops only.
- Content rules: Tahbeer / Maydan / تحبير / ميدان absent from all page text outside `#products`, metadata, JSON-LD and OG card; logo matches `brand/logo.jpeg` orientation.
- Reduced-motion mode skips the preloader and reveals all content immediately without transforms.
- Post-deploy: `/healthz`, HTML headers (`Cache-Control: no-cache`, CSP with `font-src 'self' data:`), single immutable Cache-Control on `/assets/*`, manifest MIME, `/does-not-exist.js` → 404, `https://ghawadi.com` + `https://www.ghawadi.com`, TLS, OG image, sitemap/robots, zero console errors.

---

## Contact

- Projects & partnerships: **contact@ghawadi.com**
- Product support: **support@ghawadi.com**
- GitHub: [github.com/ghawadi](https://github.com/ghawadi)

© 2026 Ghawadi. All rights reserved.
