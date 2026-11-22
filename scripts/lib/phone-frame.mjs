import sharp from 'sharp';

/**
 * Wraps a phone screenshot in a simple phone frame.
 * Returns a transparent PNG buffer sized to the screenshot plus the bezel.
 */
export async function phoneFrame(input, { frameColor = '#1c1c1e', island = true, device = 'phone' } = {}) {
  const { width: sw, height: sh } = await sharp(input).metadata();
  if (device === 'browser') return browserFrame(input, sw, sh);

  // Proportions based on screen width, so any screenshot size works.
  // Tablet: thicker even bezel, softer corners, no notch (iPad landscape is 1180 wide).
  const tablet = device === 'tablet';
  if (tablet) island = false;
  const u = tablet ? sw / 1180 : sw / 390; // 390 = iPhone logical width
  const bezel = Math.round((tablet ? 22 : 12) * u);
  const screenRadius = Math.round((tablet ? 20 : 44) * u);
  const outerRadius = screenRadius + bezel;
  const W = sw + bezel * 2;
  const H = sh + bezel * 2;

  const screenMask = Buffer.from(
    `<svg width="${sw}" height="${sh}"><rect width="${sw}" height="${sh}" rx="${screenRadius}" fill="#fff"/></svg>`,
  );
  const screen = await sharp(input)
    .resize(sw, sh)
    .composite([{ input: screenMask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const frame = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" rx="${outerRadius}" fill="${frameColor}"/>
  <rect x="${u}" y="${u}" width="${W - 2 * u}" height="${H - 2 * u}" rx="${outerRadius - u}"
        fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="${1.5 * u}"/>
</svg>`);

  const islandW = Math.round(120 * u);
  const islandH = Math.round(34 * u);
  const islandSvg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect x="${(W - islandW) / 2}" y="${bezel + 11 * u}" width="${islandW}" height="${islandH}"
        rx="${islandH / 2}" fill="#000"/>
</svg>`);

  const buffer = await sharp({
    create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([
      { input: frame, top: 0, left: 0 },
      { input: screen, top: bezel, left: bezel },
      ...(island ? [{ input: islandSvg, top: 0, left: 0 }] : []),
    ])
    .png()
    .toBuffer();

  return { buffer, width: W, height: H, radius: outerRadius };
}

/**
 * A desktop browser window for web pages: a slim top bar with three dots, the page below,
 * rounded outer corners. Proportions are based on a 1440-wide page.
 */
async function browserFrame(input, sw, sh) {
  const u = sw / 1440;
  const bar = Math.round(40 * u);
  const radius = Math.round(14 * u);
  const W = sw;
  const H = sh + bar;
  const dot = (cx, color) => `<circle cx="${cx * u}" cy="${bar / 2}" r="${6 * u}" fill="${color}"/>`;
  const chrome = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" rx="${radius}" fill="#2a2a2e"/>
  ${dot(22, '#ff5f57')}${dot(42, '#febc2e')}${dot(62, '#28c840')}
  <rect x="${W / 2 - 220 * u}" y="${bar / 2 - 11 * u}" width="${440 * u}" height="${22 * u}" rx="${11 * u}" fill="#ffffff" fill-opacity="0.08"/>
</svg>`);
  const pageMask = Buffer.from(
    `<svg width="${sw}" height="${sh}"><path d="M0 0H${sw}V${sh - radius}A${radius} ${radius} 0 0 1 ${sw - radius} ${sh}H${radius}A${radius} ${radius} 0 0 1 0 ${sh - radius}Z" fill="#fff"/></svg>`,
  );
  const page = await sharp(input).composite([{ input: pageMask, blend: 'dest-in' }]).png().toBuffer();
  const buffer = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: chrome, top: 0, left: 0 },
      { input: page, top: bar, left: 0 },
    ])
    .png()
    .toBuffer();
  return { buffer, width: W, height: H, radius };
}
