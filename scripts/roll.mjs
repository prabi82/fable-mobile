#!/usr/bin/env node
/**
 * Deterministic structure roll for fable-mobile.
 * Usage: node scripts/roll.mjs "App or Client Name" [--append]
 *
 * Seed = sum of char codes of the name. Each axis uses a prime offset to
 * decorrelate picks. Collisions against the last 3 registry entries bump
 * the pick by +1 (mod N) per collision.
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const AXES = [
  { key: 'onboarding', offset: 0, n: 6, labels: [
    'value-swiper-cards', 'progressive-single-benefit', 'skip-to-auth-minimal',
    'interactive-demo-first', 'personalization-quiz', 'brand-splash-then-auth'
  ]},
  { key: 'auth', offset: 11, n: 5, labels: [
    'phone-otp-first', 'email-plus-social', 'biometric-forward',
    'guest-first-deferred', 'sso-enterprise'
  ]},
  { key: 'nav', offset: 23, n: 6, labels: [
    'bottom-tabs-3', 'bottom-tabs-5', 'tabs-plus-center-action',
    'top-segmented-gestural', 'stack-first-minimal', 'bottom-sheet-hub'
  ]},
  { key: 'home', offset: 37, n: 7, labels: [
    'scrolling-feed', 'card-stack-dashboard', 'hero-action-plus-list',
    'map-first', 'search-first', 'timeline-agenda', 'grid-catalog'
  ]},
  { key: 'cells', offset: 53, n: 5, labels: [
    'flat-divider-rows', 'soft-cards-gap', 'edge-to-edge-image-rows',
    'compact-dense-rows', 'oversized-feature-cards'
  ]},
  { key: 'detail', offset: 71, n: 5, labels: [
    'hero-collapse-header', 'tabbed-sections', 'sheet-over-context',
    'long-scroll-sectioned', 'media-top-action-bar-pinned'
  ]},
  { key: 'colorMode', offset: 89, n: 4, labels: [
    'light', 'dark', 'system-adaptive', 'brand-immersive-headers'
  ]},
  { key: 'type', offset: 101, n: 8, labels: [
    'system-native-stack', 'plus-jakarta-sans', 'outfit', 'dm-sans',
    'work-sans', 'archivo', 'instrument-sans', 'source-sans-3'
  ]},
  { key: 'radius', offset: 113, n: 4, labels: [
    'sharp-4', 'soft-12', 'round-20', 'mixed-cards-round-controls-tight'
  ]},
  { key: 'motion', offset: 127, n: 5, labels: [
    'spring-playful', 'fluid-subtle', 'instant-utilitarian',
    'cinematic-reveals', 'calm-fade-only'
  ]},
  { key: 'density', offset: 139, n: 3, labels: [
    'comfortable', 'compact', 'spacious'
  ]},
  { key: 'emptyState', offset: 151, n: 4, labels: [
    'typographic', 'subtle-line-art', 'data-ghost-skeleton', 'action-first-cta'
  ]},
];

function seedFromName(name) {
  return [...name].reduce((sum, c) => sum + c.charCodeAt(0), 0);
}

function roll(seed, offset, n) {
  return ((seed + offset) % n + n) % n;
}

function loadRegistry() {
  try {
    return JSON.parse(readFileSync(join(ROOT, 'registry.json'), 'utf8'));
  } catch {
    return { version: 1, projects: [] };
  }
}

function resolveCollisions(seed, recent) {
  const result = {};
  const overrides = [];
  for (const axis of AXES) {
    let pick = roll(seed, axis.offset, axis.n);
    let attempts = 0;
    while (recent.some(p => p[axis.key] === pick) && attempts < axis.n) {
      pick = (pick + 1) % axis.n;
      attempts++;
    }
    if (attempts > 0) overrides.push(`${axis.key}: bumped +${attempts} (collision)`);
    result[axis.key] = pick;
    result[`${axis.key}Label`] = axis.labels[pick];
  }
  return { result, overrides };
}

function main() {
  const args = process.argv.slice(2).filter(a => a !== '--append');
  const append = process.argv.includes('--append');
  const clientName = args.join(' ').trim();

  if (!clientName) {
    console.error('Usage: node scripts/roll.mjs "App or Client Name" [--append]');
    process.exit(1);
  }

  const seed = seedFromName(clientName);
  const registry = loadRegistry();
  const recent = registry.projects.slice(-3);
  const { result, overrides } = resolveCollisions(seed, recent);

  console.log(`Client: ${clientName}`);
  console.log(`Seed: ${seed}`);
  console.log('');
  console.log('Mobile roll:');
  for (const axis of AXES) {
    console.log(`  ${axis.key}=${result[axis.key]} (${result[`${axis.key}Label`]})`);
  }
  console.log('');
  console.log('Brief line:');
  console.log('Mobile roll: ' + AXES.map(a => `${a.key}=${result[a.key]}`).join(', '));

  if (overrides.length) {
    console.log('');
    console.log('Overrides:');
    overrides.forEach(o => console.log(`  - ${o}`));
  }
  if (recent.length) {
    console.log('');
    console.log('Compared against:', recent.map(p => p.client).join(', '));
  }

  if (append) {
    registry.projects.push({
      client: clientName,
      date: new Date().toISOString().slice(0, 10),
      industry: 'pending',
      ...Object.fromEntries(AXES.map(a => [a.key, result[a.key]])),
      paletteFamily: 'pending',
      notes: overrides.join('; ') || '',
    });
    writeFileSync(join(ROOT, 'registry.json'), JSON.stringify(registry, null, 2) + '\n');
    console.log('');
    console.log('Appended to registry.json');
  }
}

main();
