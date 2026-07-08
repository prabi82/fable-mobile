# Accessibility (Mobile)

Gating rules — verification fails without them.

## Touch targets

- Minimum 44×44pt everywhere; 48pt+ for field/gloved contexts (see industry pack)
- Spacing between adjacent targets ≥ 8px
- Full-row tap areas on list cells (not just the text)
- Swipe-revealed actions have a visible alternative (overflow menu)

## Type and Dynamic Type

- Body ≥ 15px prototype baseline (16px preferred); captions ≥ 12px never interactive
- Line height 1.3–1.5 body; 1.1–1.2 for large titles
- Layouts must survive +30% text: test by bumping root font-size — no clipped labels,
  no fixed-height text containers
- Tab labels short enough for both locales (bilingual check)

## Contrast (WCAG AA)

| Element | Ratio |
|---------|-------|
| Body text, cell titles | 4.5:1 |
| Secondary text (subs, captions) | 4.5:1 |
| Large titles (24px+) | 3:1 |
| Tint-on-surface interactive text | 4.5:1 — darken tint for text if brand fails |
| Chips: text vs chip background | 4.5:1 |
| Focus indicators | 3:1 vs adjacent |

Dark mode rolled? Re-verify every pair on dark surfaces.

## Screen reader semantics (prototype HTML)

- Screens: `<section role="group" aria-label="{Screen name}">`
- Tab bar: `role="tablist"` / `role="tab"` / `aria-selected`
- Icon-only buttons: `aria-label` always
- Status chips: text inside, never color-only
- Toasts: container `aria-live="polite"`; errors `assertive`
- Images with meaning: alt text; decorative: `alt=""`
- Sheets/modals: focus moves in, Escape/scrim closes, focus returns

## Keyboard (prototype runs in browsers)

- All tap targets are `<button>`/`<a>` — never bare `<div onclick>`
- `:focus-visible` ring in `--tint`, 2px, offset 2px; `outline: none` banned without
  replacement
- Tab order follows visual order per screen

## Forms

- Visible `<label>` per input (placeholder is not a label)
- `inputmode` + `autocomplete` set: `tel`, `email`, `numeric`, `one-time-code`
- Errors: `aria-invalid` + specific text below the field; focus first invalid on submit
- OTP: paste enabled, auto-advance, `autocomplete="one-time-code"`

## Motion and vestibular safety

- `prefers-reduced-motion` collapses all motion to fades (see motion.md)
- No parallax on scroll content; no auto-playing carousels
- Flashing content banned

## RTL (bilingual clients)

- Logical properties (`padding-inline`, `margin-inline-start`) from the start
- `dir="rtl"` flips: chevrons, back arrows, cell lead/trail, tab order
- Numerals: Western Arabic unless client materials use Eastern Arabic-Indic
- Verify tab labels and buttons fit in Arabic (usually longer)

## One-handed reality check

Primary CTA reachable by thumb (bottom 60%); top-corner actions are secondary only;
critical flows completable one-handed.
