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
| Make visitors feel like they are watching a film, not browsing a template | A real 23-second in-browser film player, studio title-card preloader, film-strip marquee, pinned projector-lit manifesto, scene slates, sticky premiere stack, four-act process monitor, cinema HUD and closing credits |
| Explain the three services clearly | Dedicated service cards with concrete capability chips and pre-addressed contact links |
| Prove craft through real products | Full-width alternating product stories with faithful, code-built previews, live links and a large-screen sticky "premiere" stack; product names appear only in this section |
| Serve Arabic and English audiences equally | Complete dictionaries (including film scenes), true RTL layout, Arabic display/body faces, localised product mockups and film player, RTL-aware motion, icons and bidi-safe counters |
| Work beautifully in light and dark environments | Token-driven themes, pre-paint bootstrap, always-dark product stages, film strip, film player and HUD |
| Convert visitors | Hero CTA + film button, project and support email cards, one-click copy, ready-made project topics and generic support topics |
| Stay fast, accessible and cheap to run | Static build, self-hosted fonts, no backend, no video downloads, no third-party scripts, single Nginx container |

### Non-goals

- No CMS, authentication, database, analytics or tracking cookies.
- No contact form backend — email actions use `mailto:` so conversations start directly in the visitor's mail client.
- No separate localised URLs — one page serves both languages and updates the document in place.
- Product previews are illustrative recreations, not live iframes or screenshots.
- No product names outside the Products section — not in the hero, support card, footer, JSON-LD or social card. The hero visual is a Ghawadi Studio workspace only (no mobile quiz mockup).

---

## 2. Narrative & site map

The landing page is a single scroll-driven film sequence, numbered like scenes. The preloader is a studio title card; the hero offers an actual 23-second in-browser film ("The Ghawadi Film") alongside the scroll experience.

| # | Section | DOM id | Purpose | Signature moment |
| --- | --- | --- | --- | --- |
| — | Preloader | — | Studio title card shown on the first visit per session | "Ghawadi Studio presents", rotating orbit rings, logo, bilingual wordmark, progress counter `000 → 100`, REC/REEL HUD, top/bottom aperture-shutter exit |
| 0 | Hero | `#top` | Position Ghawadi, introduce the offer, route to contact / film | Three-line masked headline, constellation canvas, vignette, pointer-tilted Ghawadi Studio workspace, floating glass chips, **Watch the film · 00:23** button; no product names |
| — | Capability film strip | — | Rhythmic 35mm transition after the hero | Dark film strip with sprocket perforations, framed capability cells, infinite scroll pausing on hover |
| 01 | Manifesto · Scene 01 | `#belief` | State the belief: software should feel like momentum | Pinned full-viewport shot (190vh desktop): projector beams, slow film reel, floating dust, corner brackets; statement illuminates word by word; aside card "One team. Three crafts. Zero gaps." |
| 02 | Services · Scene 02 | `#services` | Present the three disciplines | Scene slate + three cards, each with a live animated diorama (apps, flow network, design transformation) |
| 03 | Products · Scene 03 | `#products` | Showcase Tahbeer & Maydan (the only place they are named) | "Premiere" chips; alternating product stories; large desktops stack them as sticky cards where the first scales/dims as the second slides over; parallax dark stages |
| — | Stats | — | Quick factual rhythm: 02 products, 03 disciplines, 02 languages, 100% tailored | Count-up numbers in a glowing band |
| 04 | Process · Scene 04 | `#process` | Explain how Ghawadi works in four acts | Desktop: sticky "REC" monitor with four scenes + scroll-linked chapters. Mobile: one inline scene per chapter card |
| 05 | Contact · Scene 05 | `#contact` | Convert and support | Particle finale, gradient project card, glass support card with generic help topics, copy buttons, "A Ghawadi Studio production" credits + bilingual signature |
| — | Footer | — | Brand, Explore, Services, Connect, direct emails, GitHub, back to top | Compact 4-column footer, responsive brand row + 3 → 2 → 1 columns |
| — | Fixed overlays | — | Film framing that follows the scroll | **Cinema HUD** (“Now showing” + current scene + timecode/runtime) between hero and contact; scroll progress line in the header; film grain; pointer glow |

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
            ├── Preloader              studio title card while intro phase ≠ done
            ├── .site                  inert while the preloader plays or the film is open
            │   ├── Header
            │   │   ├── Brand (brand/logo-mark.svg + wordmark)
            │   │   ├── desktop nav + active section
            │   │   ├── language switch, theme toggle, CTA, menu button
            │   │   ├── scroll progress bar
            │   │   └── mobile overlay menu (AnimatePresence)
            │   ├── main#main
            │   │   ├── Hero → HeroStage (studio workspace, no phone)
            │   │   ├── Marquee (35mm film strip)
            │   │   ├── Manifesto → ManifestoWord + scene 01 slate
            │   │   ├── Services → ServiceCard → AppsScene / CustomScene / DesignScene
            │   │   ├── Products → ProductShowcase → TahbeerMockup / MaydanMockup
            │   │   ├── Stats → Counter
            │   │   ├── Process → DiscoverScene / DesignScene / BuildScene / LaunchScene
            │   │   └── Contact → ParticleField + project/support cards + credits
            │   ├── Footer → Brand (Explore / Services / Connect)
            │   └── CinemaHud          fixed “Now showing” + timecode strip
            └── AnimatePresence → FilmModal (when filmOpen)
                └── The Ghawadi Film player → 5 scenes + controls + finale
```

Shared primitives: `SplitText` (masked word reveal with gradient accents), `Reveal` (while-in-view fade/slide), `SectionHeading` (label + scene slate + title + description), `ParticleField`, `Spark`, `GithubIcon`. The film player is intentionally static-imported so its exit animation runs through `AnimatePresence`.

### 3.3 Content model

`src/i18n.ts` is the single source of truth for both languages:

```ts
const en = { meta, brand, preloader, nav, hero, film, marquee, manifesto, services, products, stats, process, contact, footer, a11y };
export type Copy = typeof en;
const ar: Copy = { /* same shape, native Arabic copy */ };
export const dictionaries: Record<Lang, Copy> = { en, ar };
```

- Accent phrases use `*asterisks*`; `lib/text.tsx` parses them into gradient segments (`parseSegments`), word tokens (`tokenize`) and rich inline nodes (`renderRich`) — reused by film scene titles.
- Headings with explicit lines use `\n` inside strings (`hero.titleLines` is an array of lines).
- `film` holds player chrome strings and five scene objects (`id: spark | design | build | launch | finale`, `kicker`, `title`, `line`). Timing lives in `lib/film.ts` (`FILM_SCENE_MS = 4600`, `filmDurationMs`, `formatTimecode`).
- Constants: `CONTACT_EMAIL`, `SUPPORT_EMAIL`, `GITHUB_URL`, `TAHBEER_URL`, `MAYDAN_URL`.
- `contact.support.topics` supplies generic help chips (Account & access, Technical questions, Feature guidance) so the support card never names products.
- `nav.services` / `products` / `process` / `contact` keys feed the header; the footer uses Explore + Services + Connect columns only.

### 3.4 Styling layers

`src/styles/index.css` imports, in order: `tokens.css` → `base.css` → `header.css` → `hero.css` → `mockups.css` → `sections-a.css` (film-strip marquee, pinned manifesto, services) → `sections-b.css` (products, premiere stack, stats, process) → `sections-c.css` (contact, support topics, credits + section responsive rules) → `footer.css` → `film.css` (film player, scenes, Cinema HUD).

Class naming is component-prefixed (`.hero-*`, `.hw-*`, `.tk-*`, `.md-*`, `.pm-*`, `.psl-*`, `.contact-*`, `.film-*`, `.fv-*`, `.cinema-hud-*`, `.scene-slate`) to avoid collisions without a CSS modules build step. Container queries (`cqw`, `cqh`, `@container`) scale the workspace, product, process and film scenes from tiny phones to large desktops.

### 3.5 Brand asset pipeline

- All identity sources live under `brand/` (moved out of the project root): `logo.jpeg` reference, `logo.svg` original export, `logo-mark.svg` production transparent gradient mark, `favicon.svg` midnight tile. React imports the mark directly with `import logoMark from '../../brand/logo-mark.svg'`.
- The original SVG stores paths in an inverted-Y coordinate system (`translate(0 2048) scale(0.1 -0.1)`). `brand/logo-mark.svg` and `brand/favicon.svg` keep this transform, which fixes the previously flipped mark: spark top-right, cloud/code stroke bottom-left, cyan “C” on the right.
- `scripts/generate-icons.mjs` (`npm run icons`) copies/exports `brand/favicon.svg` into `public/` (`favicon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`). `scripts/generate-og.mjs` (`npm run og`) renders `public/og-image.png` using the brand mark + Fontsource faces and the film-themed hero copy (no product names).

---

## 4. Runtime state & data flow

### 4.1 `AppContext`

| Value | Source of truth | Persistence | Side effects |
| --- | --- | --- | --- |
| `lang`, `dir`, `isRTL` | `<html lang>` set by inline bootstrap | `localStorage['ghawadi-lang']` | Updates `html.lang`, `html.dir`, `document.title`, description/OG/Twitter meta, `og:locale` |
| `theme` | `<html data-theme>` set by inline bootstrap | `localStorage['ghawadi-theme']` | Updates `data-theme`, `color-scheme`, `meta[name=theme-color]` |
| `t` | `dictionaries[lang]` | — | Re-renders all copy, mailto subjects and mockup language |

**First paint:** `index.html` runs a tiny synchronous script before CSS/React. Theme order: saved value → `prefers-color-scheme: light` → dark fallback. Language order: saved value → `navigator.language` starting with `ar` → English. The document title is switched to Arabic early if needed. This prevents theme/language flashes.

**Theme toggle:** adds `html.theme-transition` for ~520 ms, which temporarily applies colour transitions across the tree, then removes it so normal motion is unaffected.

### 4.2 Intro phase machine

`intro: 'playing' | 'leaving' | 'done'`

- Initial value is `done` when `prefers-reduced-motion: reduce` or `sessionStorage['ghawadi:intro'] === '1'`; otherwise `playing`.
- **playing:** Preloader is mounted; scroll is locked; `.site` is `inert`; hero entrance animations wait (`ready = false`). The preloader shows the studio presents line, rotating orbit rings, logo, bilingual wordmark and REC/REEL HUD.
- Preloader runs `animate(0, 100, { duration: 1.85, ease: [0.65, 0, 0.35, 1] })`; on completion it calls `onLeave()` → phase becomes `leaving`.
- **leaving:** scroll unlocks, session flag is written, hero becomes `ready` and animates in as the panel closes like a camera shutter / letterbox (`clip-path: inset(50% 0% 50% 0%)`, 0.92 s in-out) revealing the hero from top and bottom. A 1.15 s safety timer ensures `done`.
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
- `setScrollLocked(true)` toggles `html.is-scroll-locked` (overflow hidden) and stops/starts Lenis. Used by the preloader, mobile menu and film player.
- `scrollToId(id)` scrolls to an element with the header offset; `scrollElementToCenter(el)` centres the process chapter for progress-button navigation; `scrollToTop()` returns to the hero.
- Header brand clicks, footer brand, back-to-top, skip link and mobile menu navigation all route through these helpers so behaviour is identical with and without Lenis.

### 4.4 Process act detection

On desktop the process media column is sticky; a four-chapter column scrolls beside it. `Process` observes `.process-chapter` elements with `IntersectionObserver` and `rootMargin: '-46% 0px -46% 0px'`; whichever chapter crosses the viewport centre updates `current`. The active act drives:

1. The sticky monitor scene and its blinds-style crossfade (`AnimatePresence`, keyed by `act.id + lang`).
2. The counter (`Act 02 of 04` / `الفصل 02 من 04`).
3. Chapter emphasis (opacity + gradient rail).

Progress buttons under the monitor call `setCurrent(index)` immediately and scroll the matching chapter to centre. Below 980 px the monitor is hidden and each chapter renders its own inline `ProcessScene`, so there is no opaque sticky overlay covering text.

### 4.5 The Ghawadi Film player

`App` owns `filmOpen`; the hero’s **Watch the film · 00:23** button opens `FilmModal` inside `AnimatePresence`:

- **Isolation:** while open, `.site` is `inert`, scroll is locked via `setScrollLocked(true)`, and the dialog receives focus (`tabIndex={-1}`). Escape closes; Tab cycles through the dialog’s controls; on unmount the previous trigger is refocused after a tick.
- **Master clock:** a `requestAnimationFrame` loop accumulates elapsed time (`elapsedRef`) up to `filmDurationMs(scenes.length)` (5 × 4600 = 23000 ms). It writes the progress bar (`scaleX`) and timecode (`mm:ss / mm:ss`) directly through refs, and calls `setSceneIndex` only when the scene boundary crosses (`FILM_SCENE_MS`). On completion it marks `finished` and stops playback.
- **Scene transitions:** scenes are rendered inside `AnimatePresence mode="wait"` keyed by `id + index` (0.36 s fade/scale). A keyed `.film-flash` overlay fires a light flash on every cut; HUD letterbox bars, scanlines, vignette, REC dot and a `Scene NN / 05` counter frame the shot.
- **Scenes:** `spark` (igniting orb, horizontal/vertical anamorphic flares, expanding rings, twinkles), `design` (tilted wireframe, polished orbiting card, cursor path + click, shimmer, swatches), `build` (staggered code lines typing in `app.ts`, pipeline checks filling, platform chips appearing), `launch` (perspective floor moving, rocket accelerating through concentric orbits with trail + streaks), `finale` (centered brand mark in orbit rings, headline, Start your project + Replay).
- **Controls:** primary play/pause (becomes replay when finished), secondary replay, five-segment scene marks, continuous progress bar, timecode. `.film-screen.is-paused *` freezes every CSS animation while retaining the current frame.
- **Reduced motion:** if `prefers-reduced-motion: reduce`, opening the player starts on the static finale at `00:23 / 00:23` with the replay control — no autoplay.
- **Finale CTA:** `onStartProject` closes the film and scrolls to `#contact` (84 px below the top) after the unlock cleanup.
- **Localisation:** titles use `renderRich` with gradient accents; Arabic titles use Alexandria at relaxed line-height, scene order mirrors via CSS grid, HUD counters isolate digits in `dir="ltr"`, and progress origin flips for RTL.
- **Responsive:** the `.film-screen` is a size container. At ≤ 760 px container width scenes become single-column, non-finale visuals hide, finale keeps a smaller mark, typography and buttons scale up for touch. Below 640 px the topbar title hides and controls compress; ≤ 380 px hides the secondary replay button.

### 4.6 Pinned manifesto, sticky premiere stack & Cinema HUD

- **Manifesto (Scene 01):** `useMediaQuery('(min-width: 981px) and (prefers-reduced-motion: no-preference)')` enables pinning. The section is 190vh tall with a sticky 100svh `.manifesto-sticky`; `useScroll({ target: sectionRef, offset: ['start start', 'end end'] })` drives every `ManifestoWord`. Function-form `useTransform(progress, value => …)` is used deliberately instead of array keyframes so words stay synchronously in lockstep with scroll. Below 980 px or under reduced motion, CSS/JS unpin the section into normal flow and use viewport-entry progress (`start 0.82 → end 0.55`).
- **Products premiere stack:** at `(min-width: 1180px) and (min-height: 820px) and (prefers-reduced-motion: no-preference)`, each `.product-slot` is `position: sticky; top: header + 18px` with solid card backgrounds and bottom margins. `Products` observes the list (`start start → end end`) and scales the first card 1 → 0.9 / dims opacity 1 → 0.58 as the second slides over it. Smaller viewports use normal stacked cards without clipping.
- **Cinema HUD:** `CinemaHud` is a decorative, desktop-only fixed strip. A rAF-throttled scroll listener shows it after the hero (`heroLimit`), hides it before the contact finale, derives the active chapter from `belief → services → products → process`, and maps scroll distance at 60 px per second to `current / total` `mm:ss` timecodes plus a page-progress line.

---

## 5. Internationalisation & RTL

### 5.1 Language switching

- Toggling language never reloads the page; React re-renders with the other dictionary. `document.title`, description, OG/Twitter title and locale update immediately. Result sections animate via keyed `SplitText` / scene layers; hero heading remounts with `key={lang}` for a fresh masked reveal when back at the top.
- `localStorage['ghawadi-lang']` persists the choice for subsequent visits.
- Mockup previews (Products only):
  - **Tahbeer** is always `dir="rtl" lang="ar"` because the product is Arabic-first; UI strings inside it are intentionally Arabic in both site languages.
  - **Maydan** follows the visitor’s language: labels, question, options, team names and floating chips all switch between English and Arabic.
- The hero workspace and the film player follow the visitor’s language; product names never appear in them.

### 5.2 RTL rules

- Layout uses CSS logical properties throughout (`margin-inline`, `padding-inline`, `inset-inline-start/end`, `border-inline-start`, `text-align: start`), so switching `dir` mirrors grids, cards, nav, footer and decorative accents automatically.
- Directional icons are swapped in React (`ArrowUpLeft`, `ArrowLeft`) based on `isRTL`; CSS hover nudges mirror with `[dir='rtl']` selectors.
- Scroll progress bar uses `scaleX` with `transform-origin` set to `right` in RTL.
- LTR content (emails, URLs, code, Latin product names, stats numbers) is isolated with `dir="ltr"`.
- Arabic text never receives positive letter-spacing or `text-transform`; Arabic-specific overrides remove tracking, adjust line-height/heights (e.g. `line-height: 1.34–1.6` for headings), and switch to Alexandria for display or IBM Plex Sans Arabic for body.
- Marquee film-strip rows keep a fixed LTR track so the loop stays seamless, while each capability phrase is individually marked `dir="rtl"` in Arabic.
- Film HUD counters (`مشهد 01 / 05`) wrap digits and slash in an inner `dir="ltr"` span; player timecodes and the film progress origin flip appropriately for RTL. The film’s cinematic split layout mirrors automatically (copy left / visual right in LTR becomes copy right / visual left in RTL for alternating scenes).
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
- Product stages (`.product-stage`, service visuals, process monitor, Tahbeer/Maydan mockups), the film-strip marquee, the film player and the cinema HUD pin `color-scheme: dark` with fixed palettes so they read as cinema screens regardless of theme. The Hero vignette and pinned manifesto beams adapt separately for light mode.
- `meta[name=theme-color]` is synchronised (`#04070f` / `#f4f7fd`).
- Light/dark both have dedicated QA screenshots for hero, film strip, pinned manifesto, services, products (including premiere stack), process, contact, support topics, footer, preloader and HUD.

---

## 7. Motion system

Motion is designed as a short film: deliberate, eased, mostly transform/opacity, and always respectful of reduced-motion preferences. Core easing: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out) for entrances; `cubic-bezier(0.76, 0, 0.24, 1)` for curtains/overlays.

| Moment | Technique | Duration / timing |
| --- | --- | --- |
| Intro title card | `animate()` progress, CSS counter, orbiting rings, REC/REEL HUD, top/bottom aperture clip exit | 1.85 s count + 0.92 s shutter |
| Hero copy | Masked word `y: 114% → 0`, `opacity`, stagger 0.055 s | 0.95 s per word, starts 0.14 s |
| Hero exit on scroll | `useScroll` on hero → copy `y` / `opacity`, stage `y` + `scale 1 → 0.9`, scroll cue fade | continuous, `start start → end start` |
| Hero stage | Pointer tilt (`rotateX/Y` springs, ±5°/±3.5°), floats, orbit spin, sheen, meter fill | 5–28 s ambient loops |
| Ghawadi Film player | rAF master clock (5 scenes × 4.6 s = 23 s), `AnimatePresence` fade/scale cuts, keyed flash overlay; per-scene CSS keyframes (ignite/flares, wireframe → card + cursor, typing code + pipeline, rocket launch, finale orbit) | 23 s runtime; 0.36 s cuts; scene animations 0.5–4.6 s |
| Constellation canvas | 2D canvas, DPR ≤ 2, connected particles, pointer links, shooting stars | rAF; paused off-screen/hidden |
| Film strip marquee | CSS `translateX(-50%)` over two identical groups inside a perforated 35mm strip | 46 s linear; pauses on hover |
| Pinned manifesto | 190vh section + sticky 100svh shot; `useScroll` (start/start → end/end) drives per-word function transforms (opacity 0.12 → 1, y 10 → 0) | 0.12 progress window per word across 0.05–0.82 |
| Scene slates | `SectionHeading` label + pulsing REC dot slate (“Scene 02 · Take 01”) revealed beside each heading | whileInView once |
| Section headings | Parent `whileInView` triggers child variants; words rise from masks with index-delayed transitions | 0.9 s, stagger 0.045 s |
| Services | Reveal + hover lift, cursor-following spotlight, gradient border; scenes animate scan line, node pulses/data dashes, cursor/shine | 0.4–6 s loops |
| Products | `Reveal` wrapper + scroll-linked visual `y` parallax; large screens add sticky premiere stack (first card scales 1 → 0.9 / opacity 1 → 0.58 while second slides over); mockups animate waveforms, tokens, pads, floats | continuous, stack progress 0.34–0.62 |
| Stats | Count-up from 0 with `animate` when panel enters view | 1.7 s |
| Process (desktop) | Sticky media, scene crossfade (opacity/scale/blur), gradient progress fills, chapter opacity/rail | 0.42 s transitions, 0.55–0.6 s chapter |
| Process scenes | Radar sweep, pulse rings, blinking cursor, SVG line draw (`stroke-dashoffset`), count-ups, orbit rings | 1.7–12 s loops |
| Cinema HUD | Fixed “Now showing” pill + chapter, progress line, timecode; fades/slides in after hero and out before contact | 0.55 s transitions |
| Contact | Same `ParticleField` at lower density, animated auroras, horizon gradient, hover lifts, production credit + signature reveals | continuous |
| Micro-interactions | Button sheen sweep, icon nudges, copy success state, theme icon rotate-fade, menu icon rotate-fade, film button runtime pill | 0.22–0.35 s |

### Reduced motion

- `App` skips the preloader entirely when `prefers-reduced-motion: reduce`.
- `useReducedMotion()` removes hero title transforms, split-word motion, parallax offsets, film scene transition durations and flags the manifesto word opacity to 1.
- Manifesto pinning and product stacking media queries require `prefers-reduced-motion: no-preference`; CSS also unpins the manifesto under reduced motion.
- The film player opens directly on the static finale at `00:23 / 00:23` with the replay control instead of autoplaying.
- Global CSS sets animations/transitions to near-zero, disables marquee motion (and wraps the first group without perforations/fades), and removes decorative loops.
- Canvas `ParticleField` draws a single static frame (no rAF loop).
- Verified in QA: immediate content, unpinned manifesto, static finale, no inert wrapper, no console errors.

### Performance guardrails

- Canvas caps DPR at 2, particle count scales with area (min 24, max 95), pauses on `IntersectionObserver` off-screen or `visibilitychange`, and cleans up listeners and frames.
- The film’s master clock updates progress/timecode via DOM refs and only calls React state on scene boundaries; its rAF loop cancels on pause, finish or unmount.
- Manifesto uses function transforms (no 33 concurrent WAAPI keyframe animations); scroll-linked transforms run through Motion values.
- `CinemaHud` work is throttled with `requestAnimationFrame` and bails out of state updates when values are unchanged.
- `will-change` is limited to canvases, marquees, tilt targets, manifesto words and a few large layers.
- No video file, no external media, no iframes: the full bundle (JS + CSS) remains ~197 kB gzip.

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
- **Support card:** `support@ghawadi.com`, copy button, “Contact support” mailto with subject “Support request — Ghawadi products” (bilingual), plus generic help chips (“Account & access”, “Technical questions”, “Feature guidance”). It deliberately does not name Tahbeer or Maydan.
- **Copy buttons:** `navigator.clipboard.writeText` with a hidden `<textarea>` + `execCommand('copy')` fallback; success is announced via an `aria-live="polite"` status region, the button text changes to “Copied!” for 2.2 s and reverts.
- **Credits line:** “A Ghawadi Studio production” above the bilingual “Ghawadi · غوادي” signature closes the contact section like end credits.
- All external GitHub links use `target="_blank"` with `rel="noopener noreferrer"` and accessible labels noting they open in a new tab; product links appear only inside the Products section.
- No data leaves the browser except through the visitor’s own email client.

---

## 10. Accessibility

- **Landmarks:** `header`, `nav` (desktop + mobile labels), `main#main`, sections with `aria-labelledby`, `footer`, `article` for cards/chapters.
- **Skip link:** “Skip to content” appears on focus, focuses `main` and scrolls to top through Lenis.
- **Headings:** one `h1` (hero), `h2` per section (split-word decorative spans are `aria-hidden`, the heading carries a clean `aria-label`), `h3` for cards/products/contact.
- **Focus management:** `:focus-visible` outlines use a theme-aware `--focus` colour; mobile menu makes `main` and `footer` `inert`, closes on `Escape` and returns focus to the menu button. The film dialog focuses itself (`tabIndex=-1`, outline suppressed), traps Tab/Shift+Tab between its controls, closes on Escape and restores focus to the Watch-the-film trigger on unmount. `.site` is `inert` while the preloader plays or the film is open.
- **Preloader:** `.site` is `inert` during the intro; `role="status"` announces loading.
- **Carousel-like film strip:** duplicate track group is `aria-hidden`; region has an accessible label.
- **Film player:** `role="dialog"`, `aria-modal="true"`, localized aria-label; decorative visuals are `aria-hidden` (the Spark visual carries the scene line as its label); control buttons expose localized Play/Pause/Replay/Close labels; progress group is labelled; finale content is an `aria-live="polite"` region.
- **Decorative layers:** auroras, canvas, film-strip perforations, grids, film grain, halo rings, manifesto beams/reel/corners, Cinema HUD and mockup illustrations are `aria-hidden`.
- **Reading order vs. visuals:** film scenes are real headings/paragraphs; the Spark scene’s visual has a role/label while other scene visuals are hidden so screen-reader users hear copy once.
- **Reduced motion:** covered in §7.
- **Contrast:** all body copy, buttons, chips, nav, footer and mockup text were chosen for AA-level contrast in their theme. Colour is never the only signal (copy success also changes text to “Copied!”; process state uses labels).
- **Targets:** icon buttons 36–40 px, CTA buttons min 46–54 px, mobile menu links large rows, copy buttons min 34 px.
- **Audit in QA:** zero unnamed buttons/links, zero images missing `alt`, no duplicate IDs, single `h1`.

---

## 11. SEO & metadata

- **Title / description** updated per language in `AppContext`.
- **Canonical:** `https://ghawadi.com/`.
- **Open Graph / Twitter:** title, description, 1200×630 `og-image.png` (bilingual film-themed card generated from the corrected brand mark and Fontsource faces — “The Ghawadi Film · 00:23”, no product names), locale `en_US` / alternate `ar_AR`.
- **JSON-LD `Organization`:** names (Ghawadi / غوادي), `logo` → `https://ghawadi.com/icon-512.png`, description, contact points for sales & support, `sameAs` GitHub. Product names are intentionally omitted from structured data to honour the “products only in the Products section” rule.
- **Crawl files:** `robots.txt` allows all and points to `sitemap.xml`; sitemap contains the canonical URL.
- **Icons / PWA:** `favicon.svg`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `site.webmanifest` with standalone display and midnight theme; generated from `brand/favicon.svg` via `npm run icons`.
- **Noscript:** English + Arabic summary, services and contact emails render without JavaScript.
- Client-side rendered content is legible to crawlers that execute JS; meta/JSON-LD are present in the static HTML.

---

## 12. Build, caching & security

- **Build output:** `dist/index.html`, hashed JS/CSS/fonts in `dist/assets`, root static files. Hashed assets are safe for immutable caching.
- **Nginx cache policy:**
  - `/index.html`: `expires -1` (`no-cache`) so new deployments are picked up.
  - `/assets/*`: one year + a single `Cache-Control: public, max-age=31536000, immutable` header.
  - Root static assets (`svg`, `png`, `webmanifest`, `xml`, `txt`): seven days; the manifest is served explicitly as `application/manifest+json`.
  - Missing asset-like paths (`.js`, `.css`, fonts, maps) return real `404`s instead of the SPA shell.
- **Compression:** gzip level 6 for text/CSS/JS/JSON/SVG/woff2 above 1 KB.
- **Security headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal, `Cross-Origin-Opener-Policy: same-origin`, and a self-only CSP (`script-src/style-src 'self' 'unsafe-inline'` required by the inline theme bootstrap and Motion inline styles; `img-src 'self' data:` for the inlined SVG mark; `font-src 'self' data:` for the self-hosted faces plus tiny font subsets Vite inlines as data URIs; `connect-src 'self'`; `object-src 'none'`; `frame-ancestors 'self'`). No external requests exist to allow.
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
| Single page, in-place language switch | Instant, app-like bilingual UX with one URL and one deploy | Search engines see one URL; no separate `/ar` routes for language-specific indexing (meta + JSON-LD still expose Arabic identity) |
| Code-driven film instead of an MP4 | Crisp at any resolution, bilingual on the fly, theme-pinned, tiny payload, no media downloads or autoplay issues | It is a 23 s motion-graphics short rather than live-action footage; no audio track |
| Film player opened on demand | Keeps initial page light and gives visitors a true “watch” moment without forcing autoplay | Requires one click on “Watch the film” (prefetch not needed at ~15 kB gzip extra) |
| Pinned manifesto + sticky product stack gated to large screens | Delivers real scroll-cinema on desktop without sticky overlays clipping copy on phones | Mobile and reduced-motion users get normal-flow sections |
| Function transforms for manifesto words | Avoids Motion's WAAPI acceleration bug/stutter when many words share one scroll progress and scroll jumps happen | Slightly more JS per scroll frame for 33 spans (negligible) |
| Product names only in Products | Keeps the hero, support card, footer, JSON-LD and OG focused on Ghawadi’s own brand and avoids implying product support is limited to two products | The support card is more generic; visitors discover both products via the Products section/nav |
| Brand sources under `brand/` + generated `public/` icons | Prevents duplicate/edited marks drifting and documents the inverted-Y source transform | Asset changes require running `npm run icons` / `npm run og` |
| CSS custom properties instead of Tailwind | Exact control over the bespoke cinematic look and container-query mockups/film scenes | More CSS to maintain; documented in STYLE.md |
| Code-drawn product mockups | Always sharp, theme-independent, localisable, no screenshot drift | Not a pixel-perfect live capture; illustrative recreations |
| Lenis smooth scrolling | Premium inertial feel that fits the film concept | Must manage scroll locking and anchor offsets; disabled when reduced motion is requested |
| `mailto:` contact | Zero backend, zero spam surface, immediate action | Depends on the visitor having a configured mail client |
| Self-hosted Fontsource faces | Privacy, performance, offline-safe build | ~20 font files in `dist/assets` (only needed subsets download due to unicode-range) |
| Tahbeer mockup always Arabic, Maydan localised | Mirrors each product’s identity | Tahbeer preview has Arabic UI even for English visitors (deliberate: “Arabic-first”) |
| Inline scenes per chapter on mobile | Avoids sticky media obscuring active text | Slightly taller mobile process section; desktop keeps the cinematic monitor |
| Session-scoped preloader | First impressions without annoying repeat visits | Replays in a new tab/session |

### Possible next steps

- Add optional ambient sound design (toggle, off by default) to the film player.
- Add privacy-friendly, cookieless analytics behind an explicit consent-free configuration.
- Add locale-prefixed static routes (`/ar`, `/en`) with `hreflang` if organic Arabic search depth becomes a priority.
- Wire automated Playwright visual/functional checks into CI.
- Add a privacy policy page if analytics or a contact backend is introduced later.

---

## 15. Document maintenance

Update this file when changing section order, intro/smooth-scroll behaviour, runtime dependencies, form/contact flows, accessibility mechanics, hosting topology, or caching/security headers. Update [STYLE.md](STYLE.md) whenever tokens, typography, components or motion values change.
