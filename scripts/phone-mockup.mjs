#!/usr/bin/env node
/*
 * Wraps one phone screenshot in a simple phone frame and saves a transparent PNG.
 *
 *   npm run mockup -- <screenshot> <output.png> [--frame=#1c1c1e] [--island=false]
 *
 * For a cover with several phones, see phone-cover.mjs.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { phoneFrame } from './lib/phone-frame.mjs';

const [input, output, ...flags] = process.argv.slice(2);
if (!input || !output) {
  console.error('Usage: npm run mockup -- <screenshot> <output.png> [--frame=#1c1c1e] [--island=false]');
  process.exit(1);
}
const opt = Object.fromEntries(flags.map((f) => f.replace(/^--/, '').split('=')));

const phone = await phoneFrame(input, { frameColor: opt.frame, island: opt.island !== 'false' });
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, phone.buffer);
console.log(`Saved ${output} (${phone.width}×${phone.height})`);
