# Motion (Mobile)

Motion personality comes from the roll. One easing family per app, applied everywhere.

## Personality implementations

| Roll | Easing / duration | Feel |
|------|-------------------|------|
| 0 spring-playful | `cubic-bezier(0.34, 1.3, 0.64, 1)` 350–450ms, slight overshoot | Consumer, social, fitness |
| 1 fluid-subtle | `cubic-bezier(0.32, 0.72, 0, 1)` 250–350ms | Premium default |
| 2 instant-utilitarian | `ease-out` 120–150ms, no choreography | Field ops, pro tools |
| 3 cinematic-reveals | staged 400–600ms entrances on KEY screens only | Travel, hospitality, real estate |
| 4 calm-fade-only | opacity 200ms, no translation | Health, reading, mindfulness |

Set once:

```css
:root { --ease: cubic-bezier(0.32, 0.72, 0, 1); --dur: 300ms; }
```

## Screen transitions (prototype)

```css
.screen.active { animation: screen-in var(--dur) var(--ease); }
@keyframes screen-in { from { translate: 24px 0; opacity: 0.6; } }
.screen.active[data-from="back"] { animation-name: screen-back; }
@keyframes screen-back { from { translate: -24px 0; opacity: 0.6; } }
```

Sheets: transform translateY per `navigation-gestures.md`. Modals: fade + scale from 0.96.

## Micro-interactions

- **Press states:** every tappable scales 0.97 or backgrounds `--brand-surface` on
  `:active` — 100ms; nothing feels dead
- **Count-ups:** stats/prices animate once on first view (skip under reduced motion)
- **Pull-to-refresh:** annotate in prototype (spinner zone above content, drag hint)
- **Success moments:** checkmark draw-in (SVG stroke-dashoffset, 400ms) on booking
  confirm / task complete — the ONE celebratory beat per flow
- **Skeleton → content:** content fades in 200ms as skeleton unmounts; no layout jump

## Haptic annotations

Prototype can't vibrate; annotate intent with data attributes and a legend in BRIEF:

```html
<button class="btn" data-haptic="success">Confirm booking</button>
```

| Intent | When |
|--------|------|
| `light` | Tab switch, toggle, selection change |
| `medium` | Sheet open, pull-to-refresh trigger |
| `success` | Booking confirmed, task done, payment success |
| `warning` | Validation error, destructive confirm shown |

## Hard rules

- `prefers-reduced-motion: reduce` → collapse to calm-fade-only: no translations,
  no springs, no count-ups (final values), skeletons static
- Animate `transform` and `opacity` only — never top/left/width/height
- Nothing blocks input: transitions ≤ 450ms, no full-screen animated takeovers after
  splash
- Splash ≤ 2s total, one brand beat, straight to content
- No looping attention-seeking animation on persistent UI (badges may pulse ONCE)
- Onboarding swipes track the finger (prototype: scroll-snap), never auto-advance
  against the user
