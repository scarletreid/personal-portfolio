#!/usr/bin/env node
/*
 * Saves the portfolio slide deck (src/pages/deck.astro) as a PDF with Google Chrome.
 * Start the dev server first (npm run dev), then:
 *
 *   npm run deck                     → portfolio-deck.pdf
 *   npm run deck -- my-portfolio.pdf → a different file name
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const out = resolve(process.argv[2] ?? 'portfolio-deck.pdf');
const url = process.env.DECK_URL ?? 'http://localhost:4321/deck';
const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!chrome) {
  console.error('Google Chrome not found. Set CHROME_PATH to its executable.');
  process.exit(1);
}

// Warm up: the dev server resizes every image on the first request, which can take a while.
const res = await fetch(url).catch(() => null);
if (!res?.ok) {
  console.error(`Couldn't open ${url}. Is the dev server running (npm run dev)?`);
  process.exit(1);
}
if (!(await res.text()).includes('class="slide')) {
  console.error(`${url} didn't return the deck (an error page?). Restart the dev server and try again.`);
  process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), 'deck-chrome-'));
try {
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      '--run-all-compositor-stages-before-draw',
      '--virtual-time-budget=120000',
      `--user-data-dir=${profile}`,
      `--print-to-pdf=${out}`,
      url,
    ],
    { stdio: 'ignore' },
  );
} finally {
  rmSync(profile, { recursive: true, force: true });
}
console.log(`Saved ${out} (${(statSync(out).size / 1e6).toFixed(1)} MB)`);
