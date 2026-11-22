#!/usr/bin/env node
/*
 * Cover image with several phones, overlapping and tilted.
 *
 * Quick mode:
 *   npm run cover -- <output.png> <screen1> <screen2> [screen3] [--layout=fan|cascade|banner|stagger] [--tilt=6] [--size=1800x1200] [--bg=#hex[,#hex]]
 *
 *   fan:     the middle screen sits in front; the others tilt out behind it (best with 3).
 *   banner:  wide case header (use --size=2200x800); big phones rising from the bottom edge.
 *   stagger: same-size phones at different heights (middle highest, right second, left lowest); --tilt=6 fans them.
 *   cascade: every phone tilts the same way and steps diagonally, last screen in front.
 *
 * Config mode (for a more designed cover, e.g. a case header):
 *   npm run cover -- scripts/covers/fengkang.json
 *
 *   {
 *     "output": "src/assets/cases/fengkang/cover.png",   // .png, .webp or .jpg
 *     "size": "2200x800",
 *     "bg": "#e6f2e8,#c4e0cb",            // one color, or two for a top-to-bottom gradient; leave out for transparent
 *     "decor": "<circle .../>",           // optional SVG shapes drawn on the background (canvas pixels)
 *     "device": "tablet",                 // optional: landscape tablet frame instead of phone (also per phone)
 *     "island": false,                    // optional: no camera notch, for screens without a status bar (also per phone)
 *     "layout": "banner",                 // used for phones that have no x/y of their own
 *     "phones": ["a.webp", { "src": "b.webp", "x": 0.5, "y": 0.7, "h": 1.2, "rot": -3, "z": 10 }],
 *     "pops": [                           // pieces of a screen floated in front, like a card popping out
 *       { "src": "b.webp", "crop": [80, 420, 626, 198], "radius": 24, "x": 0.36, "y": 0.62, "w": 520, "rot": -5 }
 *     ]
 *   }
 *
 *   Positions x/y are the center, as fractions of the canvas. Phone h is a fraction of canvas height;
 *   pop w is in canvas pixels; crop and radius are in the screenshot's own pixels. z sets the stacking order.
 */
import sharp from 'sharp';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { phoneFrame } from './lib/phone-frame.mjs';

const args = process.argv.slice(2);
let cfg;
if (args[0]?.endsWith('.json')) {
  cfg = JSON.parse(readFileSync(args[0], 'utf8'));
} else {
  const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((f) => f.slice(2).split('=')));
  const [output, ...phones] = args.filter((a) => !a.startsWith('--'));
  cfg = { output, phones, layout: opt.layout, size: opt.size, bg: opt.bg, tilt: opt.tilt };
}
const phoneList = (cfg.phones ?? []).map((p) => (typeof p === 'string' ? { src: p } : p));
if (!cfg.output || phoneList.length < 1 || phoneList.length > 6) {
  console.error(
    'Usage: npm run cover -- <output.png> <screen1> <screen2> [screen3] [--layout=fan|cascade|banner|stagger] [--tilt=6] [--bg=#hex[,#hex]]\n' +
      '   or: npm run cover -- <config.json>',
  );
  process.exit(1);
}
const layout = cfg.layout ?? 'fan';
const [CW, CH] = (cfg.size ?? '1800x1200').split('x').map(Number);
const n = phoneList.length;

/** Default center x/y and height as fractions of the canvas, rotation in degrees, z = draw order. */
function defaultPlacement(i) {
  const mid = (n - 1) / 2;
  const d = i - mid;
  if (layout === 'banner') {
    // Wide case header: big phones rising from the bottom edge, front phone's top half centered.
    const spread = n === 2 ? 0.11 : 0.18;
    const front = Math.abs(d) < 0.01 || (n === 2 && d > 0);
    const h = front ? 1.2 : 1.02;
    const top = front ? 0.1 : 0.24; // phone top edge, as a fraction of canvas height
    return {
      x: 0.5 + d * spread * (n === 2 ? 2 : 1),
      y: top + h / 2,
      h,
      rot: front ? (n === 2 ? 4 : 0) : Math.sign(d) * 9,
      z: front ? 10 : i,
    };
  }
  if (layout === 'stagger') {
    // Same-size phones side by side, rising from the bottom edge at different heights:
    // middle highest, right second, left lowest. --tilt fans the sides out a little.
    // In a config, "h" (phone height, fraction of canvas) and "tops" (each phone's top edge)
    // override the defaults; a phone whose top + h stays under 1 is shown in full.
    const h = Number(cfg.h ?? 1.15);
    const tops = cfg.tops ?? (n === 2 ? [0.26, 0.1] : n === 3 ? [0.36, 0.08, 0.22] : [0.4, 0.2, 0.08, 0.3]);
    const gap = ((h * CH * 0.475 + CH * 0.08) / CW); // phone width + gap, as a fraction of canvas width
    const tilt = Number(cfg.tilt ?? 0);
    return { x: 0.5 + d * gap, y: tops[i] + h / 2, h, rot: Math.round(d) * tilt, z: 10 - Math.abs(d) };
  }
  if (layout === 'cascade') {
    const step = n === 2 ? 0.2 : 0.17;
    return { x: 0.5 + d * step, y: 0.53 - d * 0.06, h: 0.86, rot: -12, z: i };
  }
  // fan
  if (n === 2) {
    return [
      { x: 0.4, y: 0.54, h: 0.8, rot: -10, z: 0 },
      { x: 0.6, y: 0.5, h: 0.88, rot: 4, z: 1 },
    ][i];
  }
  return {
    x: 0.5 + d * 0.2,
    y: 0.5 + Math.abs(d) * 0.05,
    h: 0.88 - Math.abs(d) * 0.1,
    rot: d * 12,
    z: 10 - Math.abs(d) * 2 + (d > 0 ? 1 : 0),
  };
}

// Work on a larger canvas so tilted pieces can bleed past the edge, then crop.
const M = Math.round(CH * 0.8);
const layers = [];

/** Adds a soft drop shadow, tilts the piece and places its center at (x, y). */
async function place(buffer, { w, h, radius, x, y, rot = 0, z = 0, shadow = 0.35 }) {
  const pad = Math.round(Math.max(w, h) * 0.12);
  const shadowSvg = Buffer.from(`
<svg width="${w + pad * 2}" height="${h + pad * 2}" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${Math.max(w, h) * 0.025}"/></filter></defs>
  <rect x="${pad}" y="${pad + Math.max(w, h) * 0.025}" width="${w}" height="${h}" rx="${radius}" fill="#000" fill-opacity="${shadow}" filter="url(#b)"/>
</svg>`);
  const body = await sharp(buffer).resize(w, h).toBuffer();
  const combined = await sharp(shadowSvg).composite([{ input: body, top: pad, left: pad }]).png().toBuffer();
  const rotated = await sharp(combined)
    .rotate(rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer({ resolveWithObject: true });
  layers.push({
    z,
    input: rotated.data,
    left: Math.round(M + x * CW - rotated.info.width / 2),
    top: Math.round(M + y * CH - rotated.info.height / 2),
  });
}

for (const [i, item] of phoneList.entries()) {
  const p = { ...defaultPlacement(i), ...item };
  const phone = await phoneFrame(p.src, { device: p.device ?? cfg.device, island: p.island ?? cfg.island ?? true });
  const h = Math.round(CH * p.h);
  const s = h / phone.height;
  await place(phone.buffer, { ...p, w: Math.round(phone.width * s), h, radius: Math.round(phone.radius * s) });
}

for (const pop of cfg.pops ?? []) {
  const [cx, cy, cw, ch] = pop.crop;
  const r = pop.radius ?? 0;
  const mask = Buffer.from(`<svg width="${cw}" height="${ch}"><rect width="${cw}" height="${ch}" rx="${r}" fill="#fff"/></svg>`);
  const piece = await sharp(pop.src)
    .extract({ left: cx, top: cy, width: cw, height: ch })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();
  const s = pop.w / cw;
  await place(piece, {
    z: 20,
    shadow: 0.28,
    ...pop,
    w: Math.round(pop.w),
    h: Math.round(ch * s),
    radius: Math.round(r * s),
  });
}
layers.sort((a, b) => a.z - b.z);

mkdirSync(dirname(cfg.output), { recursive: true });
const big = await sharp({
  create: { width: CW + M * 2, height: CH + M * 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite(layers.map(({ input, left, top }) => ({ input, left, top })))
  .png()
  .toBuffer();
const art = await sharp(big).extract({ left: M, top: M, width: CW, height: CH }).png().toBuffer();

// Background: one color or a two-color gradient, plus optional round glows and decor shapes.
// Left out = transparent. Glows: [{ "x": 0.1, "y": 0.2, "r": 0.35, "color": "#2f7a4f", "opacity": 0.6 }],
// x/y as fractions of the canvas, r as a fraction of the canvas width.
if (cfg.bg || cfg.decor || cfg.glows) {
  const [c1, c2 = c1] = (cfg.bg ?? 'transparent').split(',');
  const glows = cfg.glows ?? [];
  const bg = Buffer.from(`
<svg width="${CW}" height="${CH}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    ${glows
      .map(
        (g, i) =>
          `<radialGradient id="glow${i}"><stop offset="0" stop-color="${g.color}" stop-opacity="${g.opacity ?? 0.6}"/>` +
          `<stop offset="1" stop-color="${g.color}" stop-opacity="0"/></radialGradient>`,
      )
      .join('')}
  </defs>
  <rect width="${CW}" height="${CH}" fill="url(#g)"/>
  ${glows.map((g, i) => `<circle cx="${g.x * CW}" cy="${g.y * CH}" r="${g.r * CW}" fill="url(#glow${i})"/>`).join('')}
  ${cfg.decor ?? ''}
</svg>`);
  await sharp(bg).composite([{ input: art }]).toFile(cfg.output);
} else {
  await sharp(art).toFile(cfg.output);
}
console.log(`Saved ${cfg.output} (${CW}×${CH})`);
