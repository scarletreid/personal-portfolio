// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import netlify from '@astrojs/netlify';
import { execSync } from 'node:child_process';

// "Updated on" date in the sidebar: the date of the latest git commit (Taiwan time), so it moves forward with
// every push. Falls back to today's date if git isn't available.
const ymd = (d) => d.toLocaleDateString('en-CA', { timeZone: 'Asia/Taipei' }).replaceAll('-', '/');
let siteUpdated = ymd(new Date());
try {
  siteUpdated = ymd(new Date(Number(execSync('git log -1 --format=%ct', { encoding: 'utf8' }).trim()) * 1000));
} catch {}

// https://astro.build/config
export default defineConfig({
  // Pages are built ahead of time, except the case studies and the unlock page, which run on Netlify per
  // request so the password can be checked before anything is sent (see src/middleware.ts).
  adapter: netlify(),
  env: {
    schema: {
      // The case-study password. Set it in Netlify (Site configuration → Environment variables) and,
      // for local development, in .env. Read on the server only; never sent to the browser.
      CASE_PASSWORD: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
    define: { __SITE_UPDATED__: JSON.stringify(siteUpdated) },
    // Bundle the About page's animation libraries at startup. Otherwise Vite discovers them on first
    // visit and re-bundles, and the page's script fails with "504 Outdated Optimize Dep" (no stickers).
    optimizeDeps: {
      include: ['gsap', 'gsap/Draggable', 'gsap/InertiaPlugin', 'matter-js'],
    },
  },
});
