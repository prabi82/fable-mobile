# Platform Conventions

Pick a platform posture in Phase 1 and state it in the brief. The prototype renders
in neutral device frames, but details must be consistent with the posture.

## Choosing a posture

| Signal | Posture |
|--------|---------|
| Consumer app, Gulf/global market | Cross-platform neutral, iOS-flavored polish |
| Field ops / staff tools | Android-first (device fleets) |
| Premium consumer brand | iOS-first |
| Enterprise with managed devices | Match the fleet |

## Convention table

| Element | iOS (HIG) | Android (Material 3) | Cross-neutral choice |
|---------|-----------|----------------------|---------------------|
| Back navigation | Top-left chevron + edge swipe | System back (gesture/bar) + top-left arrow | Top-left arrow, edge-swipe noted |
| Primary tabs | Bottom tab bar, labels, SF Symbols weight | Bottom navigation bar, labels | Bottom tabs with labels always |
| Titles | Large title collapsing to inline | Top app bar, medium/center | Large title collapsing |
| Sheets | Bottom sheet with grabber, detents | Bottom sheet, drag handle | Grabber + rounded top corners |
| Primary action | Prominent button in content or nav bar | FAB acceptable | In-content button; FAB only if pack justifies |
| Switches | iOS toggle | Material switch | Neutral pill toggle |
| Date/time pickers | Wheels or calendar sheet | Material date picker dialog | Calendar sheet |
| Haptics | Rich, expected | Present, lighter | Annotate intended haptics |
| Fonts | SF Pro (system-ui) | Roboto/product font | Rolled type or system stack |
| Alerts | Center alert, 2 actions max | Dialog, actions right-aligned | Center alert |
| Search | Pull-down or nav-bar search field | Persistent field or icon-expand | Field under title |

## Current platform design notes (2025–2026)

Use these when the brief's platform posture is **iOS-first** or **Android-first**. They
complement the table above; they do not replace the rolled tokens or industry pack.

### iOS — Liquid Glass (iOS 26+, iOS 27 SDK)

Apple's Liquid Glass material is for the **navigation/controls layer** (tab bars,
toolbars, sheets, sidebars) floating above content — not for cards, lists, or app
backgrounds ([HIG Materials — Liquid Glass](https://developer.apple.com/design/human-interface-guidelines/materials),
[Adopting Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass)).

For **prototypes**:

- Keep content on calm `--surface-*` tokens; let chrome read lighter / more translucent
  than the content layer (hint with `backdrop-filter` on tab bars only if iOS-first).
- Do not cover every card or list row in glass — it reads as a template and breaks hierarchy.
- Test legibility: note in BRIEF that production must be checked with Reduce Transparency
  and Increase Contrast (same as Phase 6 motion checks).

For **production (Expo)**: system navigation components pick up Liquid Glass on current
SDKs; see `references/production-expo.md` — avoid custom solid nav backgrounds that
override the system material.

### Android — Material 3 Expressive

Material 3 Expressive adds spring-based motion (expressive vs standard schemes),
richer shape, and more configurable top bars and button groups
([M3 Expressive overview](https://m3.material.io/),
[motion physics May 2025](https://m3.material.io/styles/motion/overview/how-it-works)).

For **Android-first** consumer apps:

- Map the rolled **spring-playful** motion personality to expressive, bouncy transitions;
  **instant-utilitarian** / field packs align better with the **standard** (minimal bounce)
  scheme.
- Primary actions stay in content or bottom navigation; use a FAB only when the industry
  pack justifies it (unchanged rule — Expressive does not mean FAB everywhere).

## Safe areas (prototype must respect)

```css
.screen {
  padding-top: max(20px, env(safe-area-inset-top, 47px));
  padding-bottom: max(16px, env(safe-area-inset-bottom, 34px));
}
/* In fixed 390x844 frames, hardcode: top 47px (Dynamic Island era), bottom 34px (home indicator) */
.tabbar { padding-bottom: 34px; }
```

Status bar: 47px top zone reserved; render a fake status bar (time 9:41, signal,
battery) in each frame for realism.

## Thumb-zone map (390×844)

| Zone | Reach | Place here |
|------|-------|------------|
| Bottom third | Easy | Primary actions, tab bar, key CTAs |
| Middle third | OK | Content, secondary actions |
| Top third | Hard | Titles, status, rarely-used actions |
| Top corners | Hardest | Avoid interactive; profile/settings icon acceptable |

Destructive actions: never adjacent to primary CTA; prefer swipe-to-reveal or
overflow menu with confirmation.

## What NOT to mix

- iOS chevrons + Material FAB on the same screen
- Android system-back reliance in an iOS-first design
- Two sheet styles in one app
- Center-title and large-title paradigms randomly alternating

Pick the posture, apply it everywhere, note exceptions in the brief.
