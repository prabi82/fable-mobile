# Component Library (Mobile)

Copy-paste HTML/CSS wired to tokens. Everything reads the roll (radius, density,
cells, motion) through custom properties.

## Token contract

```css
:root {
  /* Surfaces */
  --surface-0: /* screen */;
  --surface-1: /* cards */;
  --surface-2: /* sheets/overlays */;
  --border: ;
  --ink: ; --ink-2: ; --ink-3: ;

  /* Brand */
  --tint: /* interactive: buttons, active tab, links, switches */;
  --tint-ink: /* text on tint */;
  --brand: /* identity moments */;
  --brand-surface: ;

  /* Semantic */
  --ok: ; --ok-bg: ; --warn: ; --warn-bg: ; --danger: ; --danger-bg: ;

  /* Geometry (set by roll) */
  --radius-card: ; --radius-control: ;
  --cell-h: ; --gutter: ; --gap: ;
  --touch-min: 44px;

  /* Type */
  --font-ui: ;
  --fs-title1: 28px; --fs-title2: 22px; --fs-headline: 17px;
  --fs-body: 16px; --fs-sub: 14px; --fs-caption: 12px;
}
```

## Device frame (prototype shell)

```html
<div class="phone">
  <div class="statusbar"><span>9:41</span><span class="sb-right">●●● ᯤ ▮</span></div>
  <div class="screens"><!-- .screen sections --></div>
</div>
```

```css
.phone {
  width: 390px; height: 844px; position: relative; overflow: hidden;
  border-radius: 48px; border: 8px solid #1a1a1c;
  background: var(--surface-0);
}
.statusbar {
  position: absolute; top: 0; left: 0; right: 0; height: 47px; z-index: 20;
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 28px 0; font-size: 14px; font-weight: 600;
}
.screen { position: absolute; inset: 0; padding-top: 47px; display: none;
  overflow-y: auto; }
.screen.active { display: block; }
@media (max-width: 500px) {
  .phone { width: 100vw; height: 100dvh; border: none; border-radius: 0; }
}
```

Multiple frames side-by-side on desktop: wrap phones in a flex row for the
walkthrough view; single-frame mode on real devices via the media query.

## List cell (restyled by cells roll)

```html
<a class="cell" data-push="detail-1">
  <span class="cell-lead"><!-- icon/avatar/image --></span>
  <span class="cell-body">
    <span class="cell-title">Wadi Shab 4x4 Adventure</span>
    <span class="cell-sub">Tomorrow · 06:30 pickup · 8 guests</span>
  </span>
  <span class="cell-trail">OMR 35<svg class="chev">…</svg></span>
</a>
```

```css
.cell {
  display: flex; align-items: center; gap: 12px;
  min-height: max(var(--cell-h), var(--touch-min));
  padding: 10px var(--gutter);
  color: var(--ink); text-decoration: none;
}
.cell:active { background: var(--brand-surface); }
.cell-title { font-size: var(--fs-body); font-weight: 550; display: block; }
.cell-sub { font-size: var(--fs-sub); color: var(--ink-2); }
.cell-trail { margin-left: auto; display: flex; align-items: center; gap: 6px;
  font-variant-numeric: tabular-nums; color: var(--ink-2); }

/* Treatment variants */
[data-cells="dividers"] .cell + .cell { border-top: 0.5px solid var(--border); }
[data-cells="cards"] .cell {
  background: var(--surface-1); border-radius: var(--radius-card);
  margin: 0 var(--gutter) var(--gap); padding: 12px 14px;
}
[data-cells="image-rows"] .cell { padding: 0 0 var(--gap); flex-direction: column;
  align-items: stretch; }
[data-cells="image-rows"] .cell-lead { width: 100%; aspect-ratio: 16/9; }
```

## Primary button

```css
.btn {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 50px; padding: 0 20px; width: 100%;
  font: 600 var(--fs-headline) var(--font-ui);
  border-radius: var(--radius-control); border: none;
  background: var(--tint); color: var(--tint-ink);
  transition: transform 0.1s;
}
.btn:active { transform: scale(0.97); }
.btn:focus-visible { outline: 2px solid var(--tint); outline-offset: 2px; }
.btn-secondary { background: var(--brand-surface); color: var(--tint); }
.btn[data-loading] { color: transparent; position: relative; }
.btn[data-loading]::after {
  content: ''; position: absolute; width: 20px; height: 20px;
  border: 2.5px solid var(--tint-ink); border-top-color: transparent;
  border-radius: 50%; animation: spin 0.7s linear infinite;
}
@keyframes spin { to { rotate: 360deg; } }
```

Sticky bottom action bar (detail roll 4):

```css
.actionbar {
  position: absolute; bottom: 0; left: 0; right: 0;
  padding: 12px var(--gutter) calc(12px + 34px);
  background: color-mix(in srgb, var(--surface-0) 92%, transparent);
  backdrop-filter: blur(16px);
  border-top: 0.5px solid var(--border);
  display: flex; gap: 12px; align-items: center;
}
.actionbar .price { font-size: var(--fs-title2); font-weight: 700;
  font-variant-numeric: tabular-nums; }
.actionbar .btn { flex: 1; width: auto; }
```

## Form input

```css
.input {
  width: 100%; min-height: 50px; padding: 0 16px;
  font: var(--fs-body) var(--font-ui);
  background: var(--surface-1); color: var(--ink);
  border: 1px solid var(--border); border-radius: var(--radius-control);
}
.input:focus {
  outline: none; border-color: var(--tint);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--tint) 18%, transparent);
}
.input[aria-invalid="true"] { border-color: var(--danger); }
```

Labels above inputs, 14px, 550 weight. Errors below in `--danger`, 13px, specific copy.

## OTP input (auth roll 0)

```html
<div class="otp" role="group" aria-label="6-digit verification code">
  <input inputmode="numeric" maxlength="1" autocomplete="one-time-code" aria-label="Digit 1">
  <!-- ×6 -->
</div>
```

```css
.otp { display: flex; gap: 8px; justify-content: center; }
.otp input {
  width: 48px; height: 56px; text-align: center;
  font-size: 24px; font-variant-numeric: tabular-nums;
  background: var(--surface-1); border: 1px solid var(--border);
  border-radius: var(--radius-control);
}
```

Auto-advance on input, backspace steps back, paste distributes. NEVER disable paste.

## Status chip

```css
.chip {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 10px; font-size: var(--fs-caption); font-weight: 600;
  border-radius: 999px;
}
.chip::before { content: ''; width: 6px; height: 6px; border-radius: 50%;
  background: currentColor; }
.chip.ok { color: var(--ok); background: var(--ok-bg); }
.chip.warn { color: var(--warn); background: var(--warn-bg); }
.chip.danger { color: var(--danger); background: var(--danger-bg); }
```

## Skeleton + empty state

```css
.skeleton {
  background: linear-gradient(90deg, var(--surface-1) 25%, var(--border) 50%, var(--surface-1) 75%);
  background-size: 200% 100%; animation: shimmer 1.4s infinite;
  border-radius: var(--radius-control);
}
@keyframes shimmer { to { background-position: -200% 0; } }
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }

.empty { display: grid; justify-items: center; gap: 8px;
  padding: 48px var(--gutter); text-align: center; }
.empty-title { font-size: var(--fs-headline); font-weight: 600; }
.empty-sub { font-size: var(--fs-sub); color: var(--ink-2); max-width: 260px; }
```

Empty copy in industry voice with a next action — see the pack.

## Toast / snackbar

```css
.toast {
  position: absolute; left: 16px; right: 16px; bottom: calc(34px + 70px);
  padding: 14px 16px; z-index: 50;
  background: var(--surface-2); color: var(--ink);
  border-radius: var(--radius-card);
  box-shadow: 0 8px 24px rgb(0 0 0 / 0.18);
  animation: toast-in 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}
@keyframes toast-in { from { translate: 0 16px; opacity: 0; } }
```

Container `aria-live="polite"`. Auto-dismiss 4s; critical errors stay.

## Anti-generic reminders

- Everything wired to tokens; no hardcoded grays
- One icon set, consistent stroke weight
- Brand shows in: tint on interactive, splash/onboarding, empty-state art, headers
  (if colorMode roll 3) — not as decoration on every card
- Never ship happy-path only — states per SKILL.md Phase 4
