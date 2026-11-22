// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import netlify from '@astrojs/netlify';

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
    // Bundle the About page's animation libraries at startup. Otherwise Vite discovers them on first
    // visit and re-bundles, and the page's script fails with "504 Outdated Optimize Dep" (no stickers).
    optimizeDeps: {
      include: ['gsap', 'gsap/Draggable', 'gsap/InertiaPlugin', 'matter-js'],
    },
  },
});
