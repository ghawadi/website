# Ghawadi — Style Guide

The visual language of **Ghawadi (غوادي)**: a cinematic, engineering-led technology brand. Deep midnight blues and optimistic cyan light, editorial typography, calm glass surfaces, and precise motion. Arabic and English are equal citizens — neither is an afterthought.

- Companion documents: [README.md](README.md) · [DESIGN.md](DESIGN.md).
- Tokens live in [`src/styles/tokens.css`](src/styles/tokens.css). This guide describes how to use them.

---

## 1. Brand essence

- **Name:** Ghawadi · غوادي
- **Category:** Technology company — web & mobile app development, custom software (ERP/CRM), UI/UX design.
- **Tagline:** “Software that feels alive.” · «برمجيات تنبض بالحياة.»
- **Signature line:** “Lights. Camera. Code.” · «أضواء. كاميرا. كود.»
- **Personality:** confident, warm, exacting, imaginative. A studio that treats software like cinema — considered from the first frame to the final credit.
- **Motifs:**
  - The **cloud/code mark**: a single flowing blue→cyan stroke that reads as a cloud, code brackets and a spark.
  - **Light on midnight**: soft auroras, constellation lines, glass panels and luminous cyan accents against deep navy (dark) or pearl light fields (light).
  - **Numbered chapters** (`01 — Our belief`, `02 — What we do`, …) and a recurring **four-point spark**.
  - **Cinema framing** in the process section: REC indicator, corner brackets, scanlines, progress bars.
- **Do:** give typography room; use one accent idea per component; keep Arabic copy first-class and properly shaped; let dark “screens” contrast with the page theme.
- **Don’t:** use stock photography, generic purple-only gradients, playful clip-art icons, hard black shadows, or letter-spacing on Arabic.

---

## 2. Logo & brand mark

| Asset | Usage | Notes |
| --- | --- | --- |
| `brand/logo.jpeg` | Original raster reference | Light background; confirms intended orientation (spark top-right, cloud/code stroke bottom-left, cyan “C” right) |
| `brand/logo.svg` | Original vector source | Paths are stored in an inverted-Y coordinate system (`translate(0 2048) scale(0.1 -0.1)`) — the transform must be applied |
| `brand/logo-mark.svg` | Header, footer, preloader, film finale, mockups, hub icon (imported by React) | Transparent corrected mark, gradient `#3D78FF → #289AF5 → #4FE2FF`, cropped `viewBox="455 560 1135 920"` with the original transform applied |
| `brand/favicon.svg` → `public/favicon.svg` | Browser tab, PWA source (generated) | Corrected mark in bright blue→cyan on a rounded midnight tile (`#0B1838 → #040915`, radius 116 on 512) with a top-right glow |
| `public/icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Manifest / iOS (generated) | Rasterised from `brand/favicon.svg` by `npm run icons` |
| `public/og-image.png` | Social sharing (generated) | 1200×630 dark film-themed card: corrected mark, English headline + Arabic tagline, “Watch the film” + “Lights. Camera. Code.” chips, no product names |

**Orientation:** never mirror, rotate or flip the mark. Earlier builds ignored the source SVG’s vertical flip because the parent transform was dropped; `brand/logo-mark.svg` and `brand/favicon.svg` now wrap the original paths in their transform. In RTL layouts the lockup is **not** mirrored — it remains `dir="ltr"`.

**Lockup (`Brand` component):** mark (48×40 desktop; 36×31 ≤600 px; 34×29 ≤420 px) + `Ghawadi` in Space Grotesk 700 (1.36rem, tracking −0.04em) + vertical divider + `غوادي` in Alexandria 600 (0.95rem, `--text-soft`). The lockup itself is always `dir="ltr"` so the mark stays to the left of the names even on RTL pages. In the header on RTL pages the whole lockup sits on the right; the Arabic suffix stays attached to the wordmark. Under 420 px the Arabic suffix is hidden to protect header space.

**Hover:** mark scales to 1.07 and rotates −2°, 0.5 s ease-out.

**Clear space:** at least the height of the dot in the mark around the lockup. Never stretch, rotate or recolour the mark; never place the favicon tile on a light background without its own midnight tile.

---

## 3. Voice & tone

| | English | العربية |
| --- | --- | --- |
| Personality | Assured studio director: vivid, concise, active verbs | واثق ودافئ وعملي؛ جمل قصيرة تبدأ بفكرة واضحة |
| Film voice | Short cinematic lines: “Every idea starts in the dark.” | جمل سينمائية قصيرة: «كل فكرة تبدأ في الظلام.» |
| Headlines | Metaphor with restraint: “We build software that feels alive.” | «نصنع برمجياتٍ تنبض بالحياة.» |
| Service copy | Concrete outcomes, no buzzword soup | نتائج ملموسة بلا حشو |
| Products | Named only inside the “Our products” section — Latin name + Arabic alongside (Tahbeer تحبير · Maydan ميدان). Never in hero, support card, footer, film, JSON-LD or OG card | أسماء المنتجات تظهر فقط في قسم «منتجاتنا» مع الاسم اللاتيني والعربي |
| Support | Generic and welcoming: “Need a hand with one of our products?” with help topics, no product names | عام ومرحّب: «هل تحتاج مساعدة في أحد منتجاتنا؟» مع مواضيع مساعدة بلا أسماء منتجات |
| CTAs | “Start your project”, “Watch the film”, “Discuss this service” | «ابدأ مشروعك»، «شاهد الفيلم»، «تحدّث إلينا عن هذه الخدمة» |
| Errors / edge states | Calm, helpful, no blame | هادئ ومفيد |

**Copy rules**

- Arabic is written as native marketing Arabic (no dialect, no literal English structure).
- Use **Western digits** (`0-9`) in both languages: `02`, `100%`, `11`, `05:38`.
- Keep Latin technical tokens (`ERP`, `CRM`, `iOS`, `Android`, `UI/UX`, `AR/EN`) in Latin script.
- Accent phrases in copy are marked with `*asterisks*` for gradient emphasis; use sparingly (one phrase per heading or paragraph).
- Sentence case for English headings; no ALL CAPS except small tracking labels (section labels, chips, eyebrows).
- Em dashes are welcome in English; Arabic uses spacing around `—` similarly but avoids dense punctuation.
- Film scene kickers and HUD counters are bilingual (`Scene 02 — Design` / `المشهد 02 — التصميم`); digits and slashes inside Arabic HUDs are isolated with `dir="ltr"`.
- Product names are written only inside the Products section copy and its previews. The film, hero, support card, footer, JSON-LD and social card stay product-agnostic.
- Official product taglines (inside Products only):
  - Tahbeer EN: “Authentic voices, carefully curated.” · AR: «صوتٌ يُروى بإسناد، ومكتبةٌ تُنتقى بعناية.»
  - Maydan EN: “Turn any quiz into a living arena.” · AR: «حوّل أي اختبار إلى ميدان حيّ.»

---

## 4. Color system

All colours are CSS custom properties. Components reference semantic tokens, never raw hex values. Values are defined in `src/styles/tokens.css`.

### 4.1 Core semantic tokens

| Token | Dark | Light | Role |
| --- | --- | --- | --- |
| `--bg` | `#04070f` | `#f5f7fc` | Page background |
| `--bg-2` | `#070c1a` | `#edf2fb` | Gradient mid-stop / alternate section |
| `--bg-3` | `#0a1122` | `#e3ebf9` | Active pills, recessed fills |
| `--surface` | `rgba(11,19,38,.72)` | `rgba(255,255,255,.76)` | Glass chips, small controls |
| `--surface-2` | `rgba(18,30,58,.82)` | `rgba(255,255,255,.92)` | Hover fills |
| `--border` | `rgba(148,178,255,.14)` | `rgba(15,42,94,.12)` | Default hairlines |
| `--border-strong` | `rgba(148,178,255,.27)` | `rgba(15,42,94,.22)` | Emphasised outlines |
| `--text` | `#f3f6ff` | `#071126` | Primary text |
| `--text-soft` | `#b4c0dc` | `#3d4f72` | Body copy |
| `--text-muted` | `#7a89aa` | `#667795` | Labels, captions |
| `--brand` | `#2f6dff` | `#1e57e6` | Primary blue |
| `--brand-2` | `#19c7f2` | `#0891c4` | Cyan accent |
| `--brand-3` | `#7c5cff` | `#6d4aff` | Violet accent |
| `--cyan` | `#5ee7ff` | `#089ec7` | Highlights, focus details, small icons |
| `--accent-soft` | `rgba(47,109,255,.15)` | `rgba(30,87,230,.09)` | Tinted pills, active backgrounds |
| `--grad-text` | `#94c5ff → #62e9ff → #b3bcff` | `#1a4fd6 → #0a8fc4 → #5b45dd` | Gradient emphasis text |
| `--grad-brand` | `#2f6dff → #19c7f2` | `#1e57e6 → #0e9fd6` | Progress fills, rules, small accents |

### 4.2 Surfaces, buttons & effects

| Token | Dark | Light |
| --- | --- | --- |
| `--card-bg` | `linear-gradient(165deg, rgba(14,24,48,.9), rgba(7,12,26,.92))` | `linear-gradient(165deg, rgba(255,255,255,.95), rgba(244,248,255,.93))` |
| `--product-card-bg` | `linear-gradient(150deg, rgba(13,24,48,.93), rgba(5,10,22,.96))` | `linear-gradient(150deg, rgba(255,255,255,.97), rgba(241,246,255,.94))` |
| `--stats-bg` | `linear-gradient(135deg, rgba(14,29,64,.94), rgba(6,12,27,.97))` | `linear-gradient(135deg, rgba(255,255,255,.96), rgba(234,242,255,.94))` |
| `--footer-bg` | `#03060d` | `#edf2fb` |
| `--btn-primary-bg` | `linear-gradient(135deg,#3ec9ff,#5fe7ff 55%,#8db7ff)` with navy text `#031021` | `linear-gradient(135deg,#1a46c7,#1c5ce2)` with white text |
| `--btn-invert-bg / fg` | `#f4f8ff` / `#061127` | `#071126` / `#f4f8ff` |
| `--header-bg-scrolled` | `rgba(5,9,19,.94)` + blur(18px) saturate(150%) | `rgba(249,251,255,.94)` + blur |
| `--cursor-glow` | `rgba(75,152,255,.13)` | `rgba(37,99,235,.08)` |
| `--selection-bg / fg` | `rgba(47,109,255,.42)` / `#fff` | `rgba(30,87,230,.22)` / `#071126` |

### 4.3 Product palettes (scoped, fixed across themes except copy accents)

**Tahbeer — manuscript calm**

| Role | Value |
| --- | --- |
| Pine night (chrome/player) | `#072224` → `#0a3b38` |
| Parchment page | `#fbf7ed` / `#f4eddc`, ink `#102321`, muted `#596863` |
| Emerald brand | `#0c5c53`, secondary `#0a7c70`, deep `#073c37` |
| Gold | `#a37220` (on light), `#e2b866` / `#e7c680` (on dark) |
| Cover gradients | emerald `#0f6a5e→#052724`, indigo `#33427c→#101733`, amber `#a37220→#3d290d` |
| Stage | `#062421 → #041315 → #030c0e` with teal/gold radial glows |

Light-theme product card accents: `--product-accent: #0c7a6e`, `--product-accent-2: #8a601b`. Dark-theme: `#2ac7b1`, `#e7c27b`.

**Maydan — neon arena**

| Role | Value |
| --- | --- |
| Midnight base | `#070a18`, arena `#10173c → #080c20 → #060918` |
| Violet | `#7c5cff` (spark tile, super/energy, mode labels) |
| Sky | `#4dc3ff` (question labels, info, player tokens) |
| Mint | `#2be3a4` (correct answers, live dot, Team Falcons, success) |
| Coral | `#ff5d73` (Team Wolves, chrome dot, warmth) |
| Amber | `#ffc857` (timer, streak flame, super meter) |
| Stage | `#0b0f2b → #070a18 → #050712` with violet/mint radial glows |

Light-theme product card accents: `--product-accent: #5b3fe0`, `--product-accent-2: #0c7d68`. Dark-theme: `#a58fff`, `#4ce3b4`.

**Always-dark zones:** hero workspace, service visuals, product stages, process monitor/scenes, product mockups, the film-strip marquee, the film player and the Cinema HUD retain their dark palettes in both site themes. Only surrounding cards, copy and page-level backgrounds switch.

---

## 5. Typography

### 5.1 Families (self-hosted via Fontsource)

| Token | Family | Used for |
| --- | --- | --- |
| `--font-display` | `Space Grotesk Variable` → `Alexandria Variable` → `IBM Plex Sans Arabic` | English display headings, labels, buttons, stats |
| `--font-body` | `Manrope Variable` → `IBM Plex Sans Arabic` | English body, captions, UI |
| `--font-arabic-display` | `Alexandria Variable` → `IBM Plex Sans Arabic` | Arabic headlines, card titles, menu items |
| `--font-arabic` | `IBM Plex Sans Arabic` → `Alexandria Variable` | Arabic body copy, chips, buttons, labels |
| `--font-mono` | System monospace stack | URLs, code blocks, technical details |

Arabic swaps `--font-display` and `--font-body` on `html[lang='ar']`. Latin-only brand names (`Ghawadi`, `Tahbeer`, `Maydan`), URLs, code and numeric counters explicitly keep Space Grotesk / mono.

### 5.2 Scale & rhythm

| Element | English | Arabic |
| --- | --- | --- |
| Hero H1 | `clamp(3.4rem, 6.4vw, 5.78rem)` / 600 / line-height 0.99 / tracking −0.052em; ≤980 px: `clamp(3.1rem, 10.2vw, 5.6rem)`; ≤600 px: `clamp(2.65rem, 10.4vw, 4.2rem)` | Alexandria 700; `clamp(3.2rem, 5.85vw, 5.3rem)` / line-height 1.3 / tracking 0; ≤600 px: `clamp(2.55rem, 9.6vw, 3.9rem)` / line-height 1.34 |
| Section title (`h2`) | `clamp(2.2rem, 4.4vw, 4.2rem)` / 600 / 1.03 / −0.045em | Alexandria 700; `clamp(2rem, 4vw, 3.8rem)` / 1.34 / 0 tracking |
| Contact title | `clamp(2.5rem, 5.6vw, 5.2rem)` / 1.02 / −0.05em | `clamp(2.3rem, 4.9vw, 4.65rem)` / 1.36 |
| Manifesto statement | `clamp(1.58rem, 3vw, 2.98rem)` / 500 / 1.26 / −0.035em | Alexandria 500; `clamp(1.5rem, 2.82vw, 2.78rem)` / 1.62 |
| Card title (`h3`) | 1.2–1.68rem / 600 / tight | 1.18–1.6rem / 700 / line-height 1.4–1.6 |
| Product name | Space Grotesk 700 `clamp(2.7rem, 4.3vw, 4.1rem)` / 0.95 / −0.055em + native Arabic Alexandria 600 `clamp(1.4rem, 2vw, 2rem)` in product accent | same lockup, both names always shown |
| Body | 0.9–1.1rem / 1.65–1.85 | 0.88–1.08rem / 1.75–1.95 |
| Section label | 0.72–0.76rem / 600 / uppercase / tracking 0.16em | 0.86rem / 500 / no tracking / no uppercase |
| Small chips | 0.72–0.82rem / 600 (EN) · 500 (AR) | — |
| Micro labels inside mockups | `clamp()` + `cqw`, minimums for legibility | — |

**Arabic typography rules**

- Never apply `letter-spacing` or `text-transform` to Arabic text.
- Increase line-height for Arabic body/headings (1.55–1.95 depending on scale).
- Use `text-wrap: balance` sparingly for headings; Arabic hero lines are pre-broken (`titleLines`) and `white-space: nowrap` per line with mask padding for diacritics (e.g. `برمجياتٍ`).
- Use Western digits and isolate numbers/times with `dir="ltr"` inside RTL copy.
- Do not mix Arabic and Latin in the same display line unless it is a brand/product name lockup or a deliberate tag.

---

## 6. Layout, spacing & elevation

- **Container:** `max-width: 1280px` content + `--gutter: clamp(20px, 4vw, 48px)` padding each side.
- **Section rhythm:** `--section-y: clamp(88px, 10vw, 152px)` vertical padding. Manifesto/contact use custom spacing; the pinned manifesto occupies 190vh on desktop (5, 10, 12). Product premieres stack stickily only at ≥1180×820.
- **Header height:** `--header-h: 80px` (72 px ≤ 600 px). Section anchors land 84 px below viewport top.
- **Grid patterns:** hero 1.06fr / 0.94fr (single column ≤ 980 px); services 3 columns → 1 column (≤ 980 px); products 0.92fr / 1.08fr alternating → single column (≤ 1080 px); film player 1.02fr / 0.98fr alternating (single column inside ≤760 px container); stats 4 → 2 columns (≤ 860 px); contact cards 1.12fr / 0.88fr → single column (≤ 980 px); footer 4 columns → brand row + 3 columns (≤ 1080 px) → 2 columns (≤ 720 px) → 1 column (≤ 380 px).
- **Radii:** buttons/chips `999px`; inputs/small cards 14–18 px; standard cards 26–28 px; product cards clamp up to 40 px; contact cards up to 34 px; process monitor 30 px; product stage 30 px; mockup browser 2.6cqw.
- **Shadows:** soft ambient, never harsh. Key tokens: `--shadow-soft` (`0 16px 44px -24px rgba(0,0,0,.62)`), `--shadow-card` (`0 30px 80px -40px rgba(0,0,0,.78)`), `--glow-card` (cyan inset ring + blue bloom). In light mode shadows use blue-tinted low-opacity values.
- **Glass:** translucent surfaces use `backdrop-filter` (unprefixed only in source; the build adds the `-webkit-` prefix). Never place low-contrast text over busy glass.

---

## 7. Components

### 7.1 Buttons

| Variant | Spec | Use |
| --- | --- | --- |
| `.btn-primary` | Gradient fill (cyan→periwinkle on dark, royal blue on light), pill radius, sheen sweep pseudo-element, shadow; hover lifts 2 px, arrow nudges diagonally | Main conversions (“Start your project”, “Send an email”, header CTA) |
| `.btn-ghost` | Glass surface, 1 px strong border, play disc (`.btn-play`) with gradient fill | Secondary hero CTA (“Watch the film” with `.hero-film-time` runtime pill `00:23`), film replay buttons |
| `.btn-invert` | Inverted neutral (`#f4f8ff` dark / `#071126` light) | Product links on cards, independent of product accent |
| `.btn-outline` | Transparent, strong border, accent hover fill | Support card (“Contact support”) |
| Sizes | `.btn-sm` min 40 px; default min 46 px; `.btn-lg` min 54 px; `.btn-block` 100% | — |

All buttons: `min-height` target, 999 px radius, 700 weight in English / 600 in Arabic, `transition 0.35s var(--ease-out)` for lift/glow, focus-visible outline 2 px `--focus` offset 3 px. Inside the dark project card **and inside the always-dark film player**, `.btn-primary` is pinned to the dark-theme cyan gradient with navy text in both themes; film ghost buttons use fixed dark-glass colours.

### 7.2 Section label & heading

- Label row (`.section-heading-top`): section label left (start) + cinematic `.scene-slate` right (end) — a glass pill with blinking coral dot, `Scene NN`, hairline rule and `Take 01` (`مشهد 02 — اللقطة 01` in Arabic). Scenes: 01 manifest, 02 services, 03 products, 04 process, 05 contact. Centred headings centre the slate with the label.
- Label: hairline gradient rule (30 px wide, fading from transparent to cyan) + text in muted colour, uppercase 0.16em tracking (English). Centred variant uses a solid cyan rule.
- `SplitText` heading: accented phrases gradient-filled; each word masked (`overflow: hidden`) and animated from `y: 118%, rotate: 3°` with index-based delay (`delay + index × 0.045 s`, 0.9 s expo-out), triggered by the parent wrapper entering the viewport (`amount: 0.3`, once).
- Section heading block max-width 900 px; description max-width 650 px, 1.8 line-height.

### 7.3 Header & navigation

- Fixed, 80 px tall, full-width container. Transparent at top; scrolled state: 96% opaque backdrop colour (`--header-bg-scrolled`), blur(18px) saturate(150%), hairline bottom border. The film strip/marquee deliberately contrasts against it as a dark cinema band in both themes.
- Desktop nav: pill links, 0.9rem / 600, 8×14 px padding. Hover/active uses `--accent-soft` fill; active adds a 1 px inset ring + 4 px cyan dot under the label.
- Controls: language switch (3 px padded pill, 32 px tall buttons, active = inverted pill), 40 px circular theme toggle with rotate/fade icon transition, 40 px header CTA, 40 px menu button (≤ 980 px).
- Scroll progress: 2 px gradient bar at the bottom edge, spring-smoothed, origin flips for RTL.
- **Mobile overlay menu:** fixed full-screen `var(--bg)` panel, clipped-reveal open/close (0.62 s in-out), aurora + grid backdrop, four large numbered links (Alexandria/Space Grotesk, 1.9–3rem) with directional arrows, email link, full-width CTA, bilingual note. `Escape` closes and returns focus; background `main`/`footer` become `inert`; scroll locked.
- Breakpoints: CTA hides ≤ 1120 px; desktop nav hides + menu button appears ≤ 980 px; compact brand/controls ≤ 600 px; Arabic suffix hidden ≤ 420 px.

### 7.4 Chips & pills

- Glass chips: 1 px `--border`, `--surface` fill, 999 px radius, 5×11 px padding, 0.74–0.82 rem.
- Hero badge: 22 px radius glass pill with pulsing cyan dot; uppercase 0.1em tracking (EN), wraps gracefully at 320 px.
- Floating stage chips: dark glass `rgba(9,17,36,.82)` with 15 px radius, 28 px gradient icon tile, 0.72 rem text; dark in both themes.
- Product/brand chips keep 500 weight and zero tracking in Arabic.

### 7.5 Service cards

- 28 px radius glass card, `--card-bg`, hairline border; hover: lift 6 px, border strengthens, gradient-border overlay fades in, cursor spotlight (CSS vars `--mx/--my` from pointer) fades in. `::after` gradient border uses CSS mask compositing.
- Visual stage: 238 px tall (218 px ≤ 600 px), always-dark radial navy with 28 px grid, scanned edge highlight.
- Dioramas:
  - **Apps** — browser window with skeleton UI, glowing orb, 3.8 s scan beam; floating phone with 5.5 s bob; three capability pills (Web / iOS / Android).
  - **Custom software** — glass hub with brand mark and pulse rings; SVG paths to three nodes (ERP / CRM / Operations); dashed cyan flow overlay animates toward the hub.
  - **Design** — three-step chips (Research / Prototype / Interface), tilted dashed wireframe, polished final card with orb and shimmer sweep, animated cursor + click ring, four colour swatches.
- Hover pauses/accelerates select loops and lifts windows/cards.

### 7.6 Product stories

- Full-width card (radius up to 40 px) with accent variables per product. Alternating layout: copy on one side, visual on the other; DOM order always copy → visual, so mobile stacks copy first.
- Copy stack: index pill + uppercase category + **Premiere** chip (blinking coral dot, pushed to the inline-end) → product name lockup → tagline → description → three check bullets → chips → inverted CTA + URL.
- Visual stage: always dark with themed radial glows + subtle dot pattern, min-height 560 px desktop (auto on mobile), radius 30 px, padding clamp(16–28 px). Mockups use container query units; outer floats use `floaty` 6–7 s loops.
- Scroll parallax: visual translates 34 px → −34 px across its pass through the viewport (disabled under reduced motion).
- **Premiere stack (≥1180×820, no reduced motion):** `.product-slot` wrappers are sticky at `header + 18px`; the list gap collapses into slot margins; cards switch to solid dark/light backgrounds. As the second card scrolls up, the first scales `1 → 0.9` and fades `1 → 0.58` (Motion scroll progress 0.34–0.62) so the next premiere visibly slides over it. Smaller viewports use normal cards with no sticky clipping.
- Product names and URLs exist nowhere else on the page, metadata or social card.

### 7.7 Stats band

- Rounded panel (radius clamp 26–38 px), `--stats-bg`, top-right radial glow, header row (spark + uppercase label; “Ghawadi · غوادي” tag hidden in Arabic) with bottom hairline.
- 4 columns separated by 1 px borders; number on top (Space Grotesk 600, clamp 2.8–4.3rem, gradient text, tabular numerals, counting 0 → value over 1.7 s when in view), label below.
- ≤ 860 px: 2×2 grid with logical column paddings/borders; ≤ 600 px: compact spacing and 2.55–3.15 rem numbers.

### 7.8 Process monitor (desktop) & cards (mobile)

- **Desktop (≥ 981 px):** two columns (0.95fr / 1.05fr, gap clamp 32–80 px). Left column sticky at `header + 24 px`; `.process-media` is `1.03:1`, radius 30 px, container-type: size, always dark.
  - Monitor chrome: REC indicator blinking coral, counter pill, four 1 px corner brackets, faint scanlines, bottom four-segment progress strip (gradient fill for completed/current acts, clickable buttons).
  - Scenes: **Discover** radar with sweeping conic beam, orbit rings, blips and four floating labels; **Design** wireframe → polished card with cursor/click and swatches; **Build** code editor (`launch.ts`) + Code/Build/Tests pipeline + “All checks passed” pill; **Launch** animated area/line chart + orbiting rocket + chips.
  - Right chapters: each `min-height: clamp(320px, 46vh, 440px)`, inactive opacity 0.42 (0.7 on hover), active full opacity; gradient rail grows on the inline-start edge of the active chapter.
  - Scene crossfade: old scene scales to 0.985/blur 8 px/fade out while the new enters from scale 1.035/blur 8/opacity 0 in 0.42 s; `stroke-dashoffset` chart draws over 1.7 s.
- **Mobile (≤ 980 px):** sticky monitor is removed. Each chapter becomes a card (radius 26 px, glass surface, hairline border) with its scene at 16:10 on top and copy below. Inside narrow containers (≤ 430 px) build and launch scenes hide their side columns so the editor/chart stay readable. All acts are fully visible; no dimming.

### 7.9 Contact cards

- **Project card:** deep royal-blue gradient (always dark, both themes) with cyan/violet aurora, subtle grid, glass icon tile, white heading, bright cyan email link + glass copy button, pinned cyan gradient CTA, and topic pills at the bottom.
- **Support card:** theme-aware glass card; icon tile, generic heading “Need a hand with one of our products?”, description, email + copy button, outline CTA, and a “We can help with” list of check chips (Account & access, Technical questions, Feature guidance). It deliberately never names individual products.
- Cards are 34 px radius (24 px mobile), padding clamp(24–42 px); grid 1.12fr / 0.88fr collapsing to a single 650 px column ≤ 980 px.
- Copy button: 34 px min-height pill; success state swaps icon to check and text to “Copied!” with mint border/background for 2.2 s.
- Email links: Space Grotesk 600, clamp 1.1–1.52 rem, subtle underline that animates; hover shifts to cyan.
- **Closing credits:** centered hairline–spark–“A Ghawadi Studio production”–hairline line, followed by the bilingual signature “Ghawadi · غوادي” between two hairlines (the end-credits beat of the page).

### 7.10 Footer

- Background `--footer-bg` with top hairline and soft glow; **4-column grid** (brand 1.9fr + Explore, Services, Connect) — no Products column, so product names stay confined to the Products section. Collapses to brand row + 3 columns ≤ 1080 px, 2 columns (Connect spans both) ≤ 720 px, single column ≤ 380 px.
- Column headings: 0.7 rem uppercase tracking 0.15em muted (Arabic 0.82 rem, 600, no tracking).
- Links: 0.87 rem soft text; hover shifts 2 px toward the inline-end and turns text strong; external arrows turn cyan on hover.
- Brand column: Brand lockup, 0.89 rem blurb, “Lights. Camera. Code.” pill with spark.
- Bottom bar: copyright (year computed at runtime), “Crafted with intention. Engineered with care.”, and “Back to top” pill with cyan arrow.

### 7.11 The Ghawadi Film player

- **Shell:** `.film-modal` is a fixed full-viewport cinema black overlay (z-index 600, `color-scheme: dark`, outline suppressed), gradient halo pseudo-element, `.film-frame` (max-width 1620 px, 14–32 px padding, 12 px gaps) containing topbar, screen and controls. Enter fades opacity over 0.35 s; focus is held by the dialog container itself so no focus ring flashes on open.
- **Topbar:** brand lockup with the corrected mark, centred tracked eyebrow “The Ghawadi Film” (hidden ≤ 640 px), circular close button.
- **Screen:** `flex: 1`, radius 14–24 px, 1 px blue-white border, deep inner shadow, `container-type: size`; 6cqh opaque letterbox bars top/bottom; HUD row (REC + blinking dot left, localized `Scene NN / 05` right); scanline overlay; vignette; keyed flash overlay on cuts.
- **Scene layout:** 2-column grid with 5.6cqw side padding, 14cqh top / 11.5cqh bottom padding inside the letterbox; scenes 02 Design and 04 Launch flip (copy left / visual right in LTR) while 01 Spark and 03 Build place the visual first; scene 05 Finale is a centred single column (22cqh mark, kicker, big title, line, actions). At ≤760 px container width everything becomes single-column, non-finale visuals hide, finale keeps a small orbited mark; typography uses `clamp()` with `cqw` and touch-sized buttons.
- **Scene palettes:** Spark `#02040a` + blue bloom; Design violet/cyan; Build blue/teal code room; Launch horizon glow + perspective grid; Finale royal-blue aura. Accents reuse the brand cyan/blue gradient; scene visuals rely on the shared `.fv-*` animation system.
- **Finale actions:** pinned dark-theme `.btn-primary` “Start your project” + `.film-inline-replay` “Replay film”; both use pill buttons and directional arrows in RTL.
- **Controls:** 42 px cyan-gradient primary (play/pause/replay), 38 px glass replay button, flexible timeline (4 px progress track with gradient fill + five scene marks: past cyan-muted, active cyan glow) and `mm:ss / mm:ss` timecode. Under 640 px controls shrink; ≤ 380 px the secondary replay button hides.

### 7.12 Film strip, pinned manifesto & Cinema HUD

- **Film strip marquee:** always-dark 35mm band (padding 34–46 px), perforated sprocket rows (`marquee-perf` top/bottom using a repeating SVG dash tile), inner framed cells split by 1 px hairlines, blue/cyan spark separators with glow, edge fades into `#04070f`. Track 46 s linear, pauses on hover; under reduced motion the strip loses perforations/fades, wraps and centres its first group.
- **Pinned Manifesto (Scene 01):** `.manifesto` min-height 190vh; `.manifesto-sticky` sticky at top with 100svh, header-aware top padding and 46 px bottom; background layers: dual sweeping projector beams (blur 34 px, 11–14 s alternate), slow 70 s 560 px film reel with dashed/solid rings and three spokes, bottom horizon glow, drifting dust field, four 22 px corner brackets. Content layer: label + scene slate + spinning spark, 2-column statement/aside grid. Words illuminate via per-word opacity 0.12 → 1 and y 10 → 0 (function transforms) across 0.05–0.82 scroll progress. ≤ 980 px / reduced motion: section unpins, reel/beam soften, brackets hide.
- **Cinema HUD:** fixed bottom strip (inset 18–34 px, z-index 55, desktop > 1120 px), pointer-events none. Left glass pill: coral REC dot + localized “Now showing” + divider + current chapter label (01 belief, 02 services, 03 products, 04 process). Right glass pill: 112 px progress track + `mm:ss / mm:ss` runtime. Visible only after the hero and hidden before the contact finale; fades/slides 0.55 s; dark glass in both themes.

---

## 8. Motion language

| Token / pattern | Value | Feeling |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Confident expo-out entrances |
| `--ease-in-out` | `cubic-bezier(0.76, 0, 0.24, 1)` | Theatrical curtains & menu |
| `--ease-soft` | `cubic-bezier(0.33, 1, 0.68, 1)` | Small controls |
| Micro hover | 0.22–0.35 s | Snappy feedback |
| Cards / reveals | 0.5–0.9 s, 28–46 px rise | Composed, weighty |
| Stagger | 0.045–0.07 s per word/item | Typographic rhythm |
| Title card / shutter | 1.85 s progress + 0.92 s top/bottom clip to centre | Opening credits |
| Film player | 5 scenes × 4.6 s = 23 s; cuts 0.36 s; flash 0.7 s; per-scene keyframes 0.5–4.6 s | Watching a short film |
| Pinned scenes | Manifesto scroll span 190vh; per-word window 0.12 progress; premiere stack scale 1 → 0.9 / opacity 1 → 0.58 | Scrubbing a timeline |
| Ambient loops | 3.6–28 s (beams 11–14 s, reel 70 s, film strip 46 s, canvas stars) | Living background, never frantic |
| Pointer tilt | Springs stiffness 110, damping 18, mass 0.6; ±5° Y, ±3.5° X | Tactile, restrained |

- **One idea per viewport:** hero = “alive” (motion/space + film invitation), film strip = 35mm transition, manifesto = projector-lit illumination, services = miniature products, products = premiere screens, process = film monitor, contact = horizon/constellation + end credits.
- **Hover is an enhancement, not the only affordance.** All key info is visible without hover.
- **Layering rule:** filmic motion should feel like camera grammar — cuts, flashes, shuttered openings, dolly-like parallax and scrubbed time — not a pile of unrelated bounces. Each scene keeps one dominant move.
- **Reduced motion:** preloader is skipped, manifesto unpins and shows all words, premiere stack disables, film player opens statically on the finale, canvas draws one frame, loops stop and transitions collapse via CSS + `useReducedMotion`.

---

## 9. Atmosphere layers

| Layer | Behaviour | Where |
| --- | --- | --- |
| Aurora blobs | Radial gradients, blur 92–94 px, 16–24 s drift/scale loops; logical placement mirrors in RTL | Hero, contact, mobile menu, preloader |
| Grid + perspective floor | 68–72 px lines masked radially; hero floor rotated `perspective(460px) rotateX(66deg)` | Hero, contact, menu, preloader |
| Particle canvas | 24–95 particles depending on area, twinkle, distance-based constellation lines (132 px), pointer links within 170 px, occasional shooting stars every ~4–8 s; DPR ≤ 2 | Hero (density 92), contact (density 64) |
| Stage halo & orbits | Conic-gradient halo blurred 72 px spinning 28 s; two dashed/soft elliptical orbits (46 s / 64 s) | Hero stage |
| Film grain | SVG turbulence tile at 5.5% opacity (dark) / 3% (light), 9 s stepped jitter, fixed overlay | Whole page |
| Pointer spotlight | 620 px radial glow trailing pointer via springs; desktop fine pointers only | Whole page |
| Hero vignette | Radial edge darkening (55% dark / 10% light) above particles, below copy | Hero |
| Film strip | Always-dark 35mm band: SVG sprocket-hole rows, framed cells, edge fades, glowing sparks | Between hero and manifesto |
| Projector beams, reel & dust | Rotated blurred light bands, 560 px slow reel with rings/spokes, drifting dust mask, horizon glow, corner brackets | Pinned manifesto (Scene 01) |
| Film player frame | Opaque 6cqh letterbox bars, REC HUD, scanlines, vignette, keyed flash cut, grain from global overlay | The Ghawadi Film modal |
| Cinema HUD | Dark glass “Now showing” pill + runtime/progress pill, coral REC dot, fixed bottom | After hero until contact |
| Horizon | Wide elliptical top-arc glow at the contact section’s bottom edge | Contact finale |

Layers never intercept pointer events and are hidden from assistive tech.

---

## 10. Bilingual & RTL implementation rules

1. **No physical floats for content.** Use logical properties: `margin-inline`, `padding-inline`, `inset-inline`, `border-inline-start/end`, `text-align: start`.
2. **Fixed-direction islands:** code, URLs, emails, counters, brand lockup, Latin product names, film timecodes and the film-strip track use explicit `dir="ltr"`. Arabic inside a fixed-LTR strip item is marked `dir="rtl"`; HUD counters wrap `NN / 05` in a LTR span next to the Arabic word.
3. **Icons:** directional arrows are selected in JS (`ArrowUpLeft`, `ArrowLeft`) or nudged with `[dir='rtl']` selectors. Meaning-neutral icons stay unchanged.
4. **Gradients & progress:** underlines/fades start from the inline-start side; RTL overrides flip gradient direction. Progress bars (header, film, HUD) use `scaleX` with `transform-origin: right center` in RTL.
5. **Arabic type overrides:** `html[lang='ar']` rules remove tracking/uppercase, adjust line-height/size, and switch to Alexandria / IBM Plex Sans Arabic. Hero headline, film scene titles and manifesto use pre-split/masked text with generous spacing so diacritics are never clipped (film titles relax to line-height 1.34–1.38).
6. **Mixed-language product previews:** Tahbeer is Arabic-first RTL always; Maydan mirrors fully with `dir` and translated labels. Floating proof chips use logical positions so they do not cover brand marks in RTL.
7. **Film scenes:** layout mirrors automatically through CSS grid direction; scenes 02 and 04 alternate copy/visual sides in LTR and mirror in RTL. Letterbox bars, REC HUD and controls use logical flex order, while timecodes/track origin are pinned for numeric readability.
8. **Logo:** never mirrored, never flipped — even in RTL the lockup remains mark · Ghawadi · غوادي with the original mark orientation.
9. **Forms of address:** English copy is direct (“you”); Arabic uses modern standard Arabic with a warm plural/collective tone («نصنع…», «نرافقك…») and concise CTAs.

---

## 11. Iconography

- **Library:** Lucide, 1.6–2.2 px stroke weights; sizes 12–22 px depending on context. Icons are supporting actors, never decorative confetti.
- **Custom SVGs:** four-point spark (brand + marquee + bullets), GitHub mark, brand logo mark, cursor arrow (mockups), orbit/radar elements.
- **Colour:** icons inherit text or use `--cyan`, `--brand-2`, or product accents; inside dark screens they use mint/sky/amber/violet semantics.
- **Containers:** icons that need emphasis sit in 28–42 px rounded squares (`border-radius: 9–14 px`) with a tinted translucent background and 1 px border.

---

## 12. Accessibility & content hygiene

- **Contrast targets:** body/heading text ≥ 4.5:1 against its surface; large display text ≥ 3:1; button labels use the highest-contrast pair in each theme.
- **Focus:** 2 px `--focus` outline, 3 px offset, 6 px radius; never removed.
- **Touch targets:** ≥ 40 px for primary controls; ≥ 36 px for compact header controls; ≥ 46 px for CTAs.
- **Motion:** honour `prefers-reduced-motion`; no autoplay video, audio or film; marquee pauses on hover and becomes static under reduced motion; film opens statically on its finale; pinned/sticky cinematic effects require `no-preference`.
- **Focus in overlays:** mobile menu makes page regions inert; film dialog holds focus, traps Tab, closes on Escape and restores the trigger. Programmatic dialog focus does not draw a surprise ring (`outline: none` on the container) while all real controls keep visible `:focus-visible` rings.
- **Bilingual a11y:** every `aria-label`, menu label, film scene, control label, copy confirmation and email subject has an Arabic counterpart; `lang` attributes mark language islands (`lang="ar"` / `lang="en"`).
- **Images:** all `<img>` elements have `alt` (decorative marks use `alt=""` + `aria-hidden`); product previews and the Spark film visual expose a single `role="img"` description; other film visuals are `aria-hidden`.
- **No dead controls:** every button/link performs a real action (navigation, mailto, copy, scroll, open film, replay, pause, external visit).
- **Content isolation:** product names appear only in the Products section — not in the hero, film, support card, footer, metadata or OG image.

---

## 13. Do & Don’t quick reference

| Do | Don’t |
| --- | --- |
| Keep product previews inside their own dark, always-themed stages | Recolour mockups with page theme tokens or place them on white |
| Use gradient text for one emphasised phrase | Gradient-fill whole paragraphs or small body copy |
| Prefer logical properties and test both `dir` values | Hardcode `left/right` for content alignment; forget RTL arrow swaps |
| Respect the 84 px anchor offset and fixed header | Add new anchor targets without routing through `scrollToId` / Lenis |
| Animate `transform` and `opacity`; pause off-screen loops | Animate layout properties or leave rAF/IntersectionObservers running after unmount |
| Keep labels and body copy in high-contrast soft/strong text tokens | Use `--text-muted` for long paragraphs |
| Add new UI copy to both `en` and `ar` dictionaries with matching shape | Hardcode user-facing strings in components (product-native mockup copy excepted by design) |
| Document token or component changes in this file | Introduce one-off hex values without a token and rationale |
| Keep cinematic moves motivated (camera cut, shutter, dolly, scrub) | Stack random bounces/flips that fight the film illusion |
| Keep product names inside the Products section | Repeat product names in hero, footer, film, support card, JSON-LD or OG card |
| Keep the logo in its original orientation and source it from `brand/` | Flip/mirror the mark or hand-edit generated files in `public/` |

---

*Last updated: 2026-12-28 · Reflects the film player, pinned scenes, brand asset pipeline, tokens in [`src/styles/tokens.css`](src/styles/tokens.css) and copy in [`src/i18n.ts`](src/i18n.ts).*
