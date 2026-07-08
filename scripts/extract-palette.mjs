#!/usr/bin/env node
/**
 * Sample dominant colors from a logo/image URL or local path.
 * Usage: node scripts/extract-palette.mjs <image-url-or-path>
 *
 * Uses sharp when installed (npm install sharp) for accuracy;
 * falls back to a byte-sampling heuristic otherwise.
 *
 * Dashboard note: the extracted marketing palette is the SOURCE, not the
 * final UI tokens. Derive functional tokens from it — see
 * references/brand-extraction section in SKILL.md Phase 0/2.
 */

import { readFileSync, existsSync } from 'fs';

const SAMPLE_COUNT = 5;

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
}

function luminance(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function quantize(value, steps = 32) {
  return Math.round(value / steps) * steps;
}

function extractFromBuffer(buf) {
  const colors = new Map();
  const len = buf.length;
  const step = Math.max(3, Math.floor(len / 8000));
  for (let i = 0; i < len - 2; i += step) {
    const r = buf[i], g = buf[i + 1], b = buf[i + 2];
    if (r > 250 && g > 250 && b > 250) continue;
    if (r < 5 && g < 5 && b < 5) continue;
    const key = `${quantize(r)},${quantize(g)},${quantize(b)}`;
    colors.set(key, (colors.get(key) || 0) + 1);
  }
  const sorted = [...colors.entries()].sort((a, b) => b[1] - a[1]).slice(0, SAMPLE_COUNT);
  return sorted.map(([key]) => {
    const [r, g, b] = key.split(',').map(Number);
    return { r, g, b, hex: rgbToHex(r, g, b), lum: luminance(r, g, b) };
  });
}

async function trySharp(buf) {
  try {
    const sharp = (await import('sharp')).default;
    const { data, info } = await sharp(buf).resize(64, 64, { fit: 'inside' }).raw().toBuffer({ resolveWithObject: true });
    const colors = new Map();
    for (let i = 0; i < data.length; i += info.channels) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const a = info.channels > 3 ? data[i + 3] : 255;
      if (a < 128) continue;
      if (r > 250 && g > 250 && b > 250) continue;
      const key = `${quantize(r)},${quantize(g)},${quantize(b)}`;
      colors.set(key, (colors.get(key) || 0) + 1);
    }
    const sorted = [...colors.entries()].sort((a, b) => b[1] - a[1]).slice(0, SAMPLE_COUNT);
    return sorted.map(([key]) => {
      const [r, g, b] = key.split(',').map(Number);
      return { r, g, b, hex: rgbToHex(r, g, b), lum: luminance(r, g, b) };
    });
  } catch {
    return null;
  }
}

async function loadInput(input) {
  if (existsSync(input)) {
    return { buf: readFileSync(input), source: input };
  }
  if (input.startsWith('http://') || input.startsWith('https://')) {
    const res = await fetch(input, { redirect: 'follow' });
    if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${input}`);
    return { buf: Buffer.from(await res.arrayBuffer()), source: input };
  }
  throw new Error(`Not found: ${input}`);
}

function suggestTheme(colors) {
  const avgLum = colors.reduce((s, c) => s + c.lum, 0) / colors.length;
  return avgLum > 140 ? 'light' : avgLum < 80 ? 'dark' : 'hybrid';
}

async function main() {
  const input = process.argv[2];
  if (!input) {
    console.error('Usage: node scripts/extract-palette.mjs <image-url-or-path>');
    process.exit(1);
  }

  const { buf, source } = await loadInput(input);
  let colors = await trySharp(buf);
  let method = 'sharp';
  if (!colors || colors.length === 0) {
    colors = extractFromBuffer(buf);
    method = 'heuristic (install sharp for accuracy)';
  }

  const theme = suggestTheme(colors);
  const primary = colors[0];

  console.log(`Source: ${source}`);
  console.log(`Method: ${method}`);
  console.log('');
  console.log('Dominant brand colors:');
  colors.forEach((c, i) => console.log(`  ${i + 1}. ${c.hex} (lum ${Math.round(c.lum)})`));
  console.log('');
  console.log(`Marketing theme leaning: ${theme}`);
  console.log('');
  console.log('Dashboard token starting points (refine per SKILL.md Phase 2):');
  console.log(`  --brand: ${primary.hex}`);
  console.log(`  --brand-surface: mix ${primary.hex} at 4-8% into the surface neutral`);
  console.log(`  --accent-interactive: ${colors[1] ? colors[1].hex : primary.hex} (buttons, active nav, focus)`);
  console.log('  --semantic success/warn/danger: shift hue from brand, keep same saturation register');
  console.log('');
  console.log('Brief line:');
  console.log(`Existing brand: ${colors.slice(0, 3).map(c => c.hex).join(', ')}, ${theme}, type feel TBD from site audit`);
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
