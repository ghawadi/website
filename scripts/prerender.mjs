import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Injects the server-rendered React markup into both built HTML shells so the full
 * English and Arabic page content is present in the static HTML (no JS required).
 *
 * Usage: run after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
 */
const root = process.cwd();
const ssrEntryCandidates = [
  path.join(root, 'dist-ssr', 'entry-server.js'),
  path.join(root, 'dist-ssr', 'src', 'entry-server.js'),
];
const ssrEntry = ssrEntryCandidates.find((candidate) => fs.existsSync(candidate));
if (!ssrEntry) {
  throw new Error(
    `SSR entry not found. Expected one of:\n${ssrEntryCandidates.map((c) => `  - ${c}`).join('\n')}`,
  );
}

const { render } = await import(pathToFileURL(ssrEntry).href);

const targets = [
  { file: 'dist/index.html', lang: 'en' },
  { file: 'dist/ar/index.html', lang: 'ar' },
];

for (const { file, lang } of targets) {
  const fullPath = path.join(root, file);
  const html = fs.readFileSync(fullPath, 'utf8');
  const marker = '<div id="root"></div>';
  if (!html.includes(marker)) {
    throw new Error(`Expected empty ${marker} in ${file}; found prerendered content already?`);
  }
  const appHtml = render(lang);
  if (!appHtml.includes('<main')) {
    throw new Error(`Prerendered ${lang} markup looks incomplete (missing <main>).`);
  }
  fs.writeFileSync(fullPath, html.replace(marker, `<div id="root">${appHtml}</div>`));
  console.log(`prerendered ${file} (${lang}) — ${appHtml.length.toLocaleString()} chars of markup`);
}

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
