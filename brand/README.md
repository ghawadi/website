# Ghawadi Brand Assets

Single source of truth for the Ghawadi (غوادي) identity. Do not hand-edit the generated files in `public/`; update the sources here and run the asset scripts.

| File | What it is |
| --- | --- |
| `logo.jpeg` | Original raster logo reference (light background). |
| `logo.svg` | Original vector export. Its paths use an inverted Y axis (`translate(0 2048) scale(0.1 -0.1)`), so the transform must always be applied or the mark flips upside-down. |
| `logo-mark.svg` | Production transparent gradient mark used across the site (header, footer, preloader, film finale, mockups). Same original orientation/transform, cropped to `viewBox="455 560 1135 920"`, filled with the Ghawadi blue → cyan gradient (`#3D78FF → #289AF5 → #4FE2FF`). |
| `favicon.svg` | Rounded midnight tile with the mark, used for the favicon, PWA icons and Apple touch icon. |

## Orientation rules

- **Never flip or mirror the mark.** The intended orientation matches `logo.jpeg`: the spark dot sits at the **top-right**, the cloud/code stroke sweeps from the **bottom-left**, and the cyan “C” curves on the **right**.
- In RTL layouts the lockup is not mirrored; it stays `dir="ltr"` (mark · Ghawadi · غوادي).
- Keep at least the width of the spark dot as clear space around the mark.

## Generated web assets

Run from the project root:

```bash
npm run icons   # brand/favicon.svg → public/favicon.svg + icon-192.png, icon-512.png, apple-touch-icon.png
npm run og      # true-type + mark → public/og-image.png (needs `npm run preview` running)
```

- React imports the mark directly from `brand/logo-mark.svg` (Vite fingerprints it into `dist/assets`).
- `public/` holds only generated, crawlable web assets: `favicon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `og-image.png`.
- `npm run icons` requires `sharp`; `npm run og` uses `playwright-core` with a local Chrome/Edge (set `BROWSER_PATH` if auto-detection fails). Both are dev-only dependencies.
