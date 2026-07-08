# Navigation & Gestures

Build the rolled nav pattern from `variation-menus.md`, then apply these rules.

## Structure rules

- **3–5 top-level destinations max.** More = information architecture failure; regroup.
- **Labels always on tabs.** Icon-only tab bars are banned.
- **One primary action per screen.** If the roll gave tabs+center-action, the center
  button is the app's ONE creation verb (Book, Scan, Add) — never a duplicate of a tab.
- **Depth over breadth:** push screens for detail, sheets for tasks/contextual actions,
  full-screen modals only for flows that demand completion (checkout, capture).
- **Back must always work:** top-left affordance + note edge-swipe. Nothing traps.

## When to use what surface

| Surface | Use for | Not for |
|---------|---------|---------|
| Push (stack) | Detail views, drill-downs | Quick single-field tasks |
| Bottom sheet (partial) | Filters, pickers, quick actions, options | Long forms |
| Bottom sheet (tall/full) | Multi-step tasks in context (booking slot) | Top-level destinations |
| Full-screen modal | Committed flows: checkout, capture, auth | Anything cancelable-casual |
| Alert | Destructive confirm, critical errors | Marketing, tips |

## Prototype implementation (tap-through)

Screens as sections; navigation = show/hide with history stack:

```javascript
const stack = ['home'];
function push(id) {
  stack.push(id);
  render();
}
function back() {
  if (stack.length > 1) stack.pop();
  render();
}
function switchTab(id) {
  stack.length = 0; stack.push(id);
  render();
}
function render() {
  document.querySelectorAll('.screen').forEach(s =>
    s.classList.toggle('active', s.id === stack[stack.length - 1]));
  document.querySelectorAll('.tab').forEach(t =>
    t.setAttribute('aria-selected', t.dataset.target === stack[0]));
}
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-push],[data-back],[data-tab]');
  if (!nav) return;
  if (nav.dataset.push) push(nav.dataset.push);
  else if (nav.dataset.tab) switchTab(nav.dataset.tab);
  else back();
});
```

## Tab bar (prototype)

```html
<nav class="tabbar" role="tablist" aria-label="Main">
  <button class="tab" role="tab" data-tab="home" aria-selected="true">
    <svg class="tab-ic">…</svg><span>Home</span>
  </button>
  <!-- 2-4 more -->
</nav>
```

```css
.tabbar {
  position: absolute; bottom: 0; left: 0; right: 0;
  display: flex; padding: 8px 8px calc(8px + 34px); /* home indicator */
  background: color-mix(in srgb, var(--surface-0) 88%, transparent);
  backdrop-filter: blur(16px);
  border-top: 0.5px solid var(--border);
}
.tab {
  flex: 1; display: grid; justify-items: center; gap: 2px;
  min-height: var(--touch-min);
  font-size: 10px; color: var(--ink-3);
  background: none; border: none;
}
.tab[aria-selected="true"] { color: var(--tint); }
```

## Bottom sheet (prototype)

```css
.sheet {
  position: absolute; left: 0; right: 0; bottom: 0;
  background: var(--surface-2);
  border-radius: 16px 16px 0 0;
  padding-bottom: 34px;
  transform: translateY(100%);
  transition: transform 0.35s cubic-bezier(0.32, 0.72, 0, 1);
}
.sheet.open { transform: translateY(0); }
.sheet::before { /* grabber */
  content: ''; display: block; width: 36px; height: 4px;
  border-radius: 2px; background: var(--ink-3);
  margin: 8px auto 12px;
}
.scrim {
  position: absolute; inset: 0; background: rgb(0 0 0 / 0.4);
  opacity: 0; pointer-events: none; transition: opacity 0.3s;
}
.scrim.open { opacity: 1; pointer-events: auto; }
```

Scrim tap and Escape close the sheet; focus moves in and returns.

## Gesture annotations

The prototype can't implement every gesture — annotate them visibly in a corner
label or the BRIEF: edge-swipe back, pull-to-refresh, swipe-to-reveal row actions,
long-press context menus. Any swipe-revealed action needs a visible alternative
(overflow button).

## Collapsing large title (detail roll 0)

```css
.hdr { position: sticky; top: 0; z-index: 5; background: var(--surface-0); }
.hdr-large { font-size: 28px; font-weight: 700; padding: 8px 20px 12px;
  transition: opacity 0.2s; }
.hdr-inline { position: absolute; inset: 0; display: grid; place-items: center;
  font-size: 17px; font-weight: 600; opacity: 0; }
/* JS: on scroll > 44px toggle .collapsed to swap opacities */
```
