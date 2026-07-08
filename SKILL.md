---
name: fable-mobile
description: Design brand-derived, industry-specific mobile app UX/UI — onboarding, auth, navigation, home, detail screens, and states. Use when asked to design or prototype a mobile app, app screens, app flows, or a mobile-first product experience for a client. Works for any industry on iOS, Android, or cross-platform. Enforces brand extraction, platform conventions, thumb-zone ergonomics, a deterministic 12-axis variation engine so no two apps share an anatomy, realistic fake data, designed states, and device-frame verification. Don't use for marketing websites (fable-redesign) or desktop admin dashboards (fable-dashboard).
---

# Fable Mobile — brand-true app experiences, never template screens

You are not recoloring a UI kit. You are designing the app a real business would ship:
their brand translated to a native-feeling interface, their industry's core flows, their
users' one-handed reality. If the screens would fit any app in any category after a logo
swap, you have failed.

Work through the phases in order. Do not skip Phase 0.

## Repository layout

This skill is a bundle. Load reference files on demand.

| Path | When to load |
|------|--------------|
| `references/industries/{industry}.md` | Phase 0 — after identifying industry |
| `references/brief-template.md` | Phase 1 — before designing |
| `references/variation-menus.md` | Phase 3 — mobile roll |
| `references/platform-conventions.md` | Phase 2–4 — iOS/Android/cross decisions |
| `references/navigation-gestures.md` | Phase 4 — nav patterns, gestures, safe areas |
| `references/components.md` | Phase 4 — cells, sheets, tab bars, inputs |
| `references/motion.md` | Phase 4 — transitions, springs, haptics notes |
| `references/fake-data.md` | Phase 4 — realistic sample data |
| `references/accessibility.md` | Phase 4–6 — touch targets, dynamic type, contrast |
| `references/verification.md` | Phase 6 — mandatory QA |
| `references/production-expo.md` | When asked for production scope |
| `references/prompts.md` | When invoking this skill for a user |
| `scripts/roll.mjs` | Phase 3 — deterministic 12-axis roll |
| `scripts/extract-palette.mjs` | Phase 0 — brand color sampling |
| `registry.json` | Phase 3 — anti-sameness vs last 3 projects |

Agents without script execution can compute rolls manually via `references/variation-menus.md`.

## Phase 0 — Research the client and industry (mandatory)

1. **Extract the brand.** Fetch the client's site or supplied assets. Sample the logo
   (`node scripts/extract-palette.mjs <logo-url>`), note typography feel and light/dark
   leaning. Record: `Existing brand: {colors}, {light/dark}, {type feel}`.
2. **The app brand is TRANSLATED, not pasted.** Mobile surfaces are smaller and closer:
   brand hue → one interactive tint (buttons, active tab, links), calm surfaces,
   semantic colors in the same register. Brand expression concentrates in identity
   moments: splash, onboarding, empty states, headers — not every pixel.
3. **Identify the industry.** Load the matching pack from `references/industries/`:
   hospitality-dining, logistics-shipping, audit-finance-legal, construction-engineering,
   healthcare-clinics, real-estate, education, retail-ecommerce, tech-saas,
   manufacturing-industrial, tourism-culture, personal-services. The pack supplies the
   core flows, home-screen content, notification strategy, and offline expectations.
4. **Identify the user and context.** Consumer or field-staff? One-handed on the move,
   or seated? Which platform does this market actually use (Gulf consumer = both, iOS
   skews premium; field ops = often Android)? Locale and RTL needs.

## Phase 1 — Product frame

Define before designing:

- **The 3–5 core flows** (from the industry pack), e.g. clinic app: book appointment,
  view queue status, see results, pay.
- **The ONE opening job** — what the user opens the app to do 80% of the time. The
  home screen serves this job in one thumb reach.
- **The retention hook** — why they return (notifications strategy from the pack).
- **Platform posture** — iOS-first, Android-first, or cross-platform neutral; see
  `references/platform-conventions.md`. State it in the brief.

Write the brief using `references/brief-template.md`.

## Phase 2 — Token system (mobile tokens)

Define CSS custom properties (prototype) before building screens:

- **Surfaces**: base, raised (cards), overlay (sheets) — tinted neutrals, never pure
  `#fff`/`#000`. Dark mode surfaces are tinted darks.
- **Brand**: `--tint` (interactive: buttons, active tab, links, switches),
  `--brand` (identity moments), `--brand-surface` (4–8% brand mixed into neutral).
- **Semantic**: success/warn/danger in the brand's register.
- **Type scale**: mobile-safe ramp — 34/28/22/17/15/13 (iOS-flavored) or
  32/24/20/16/14/12 (Material-flavored) per platform posture. Body text NEVER below
  15px in the prototype. Tabular numerals for prices/counters.
- **Spacing**: 4pt base grid; screen gutters 16–20px; safe-area padding top/bottom.
- **Touch**: minimum target 44×44pt (iOS) / 48×48dp (Android) — token it:
  `--touch-min`.
- **Radius + motion**: set by the roll.

## Phase 3 — Mobile roll (structure is rolled, never defaulted)

**Anti-template rule.** If two apps you generate share the same onboarding + nav + home
anatomy, you have built a template. Structure is rolled per client.

1. Run `node scripts/roll.mjs "<Client/App Name>"` OR compute manually from
   `references/variation-menus.md` (12 axes: onboarding, auth, nav, home, cells,
   detail, colorMode, type, radius, motion, density, emptyState).
2. `registry.json` collisions with the last 3 projects auto-bump. Note overrides.
3. Record in brief: `Mobile roll: onboarding=, auth=, nav=, home=, cells=, detail=,
   colorMode=, type=, radius=, motion=, density=, emptyState=`.
4. Override a rolled pick only when it genuinely fights the industry pack or platform
   conventions — say why in the brief (e.g. map-first home for an audit firm: override).
5. After shipping, append: `node scripts/roll.mjs "<Name>" --append`.

## Phase 4 — Build the screen set

Default prototype = one self-contained `app.html` rendering device-frame screens
side-by-side (390×844 frames), navigable via taps. Screens in build order:

1. **Onboarding** (rolled archetype) — max 3 beats, skippable, brand-forward.
2. **Auth** (rolled pattern) — states per `references/auth-flows` section in
   `references/components.md`; OTP inputs where rolled.
3. **Home** (rolled archetype + industry pack content) — the ONE opening job answered
   above the fold, primary action in thumb zone.
4. **One core-flow screen sequence** — the most important flow from Phase 1, end to
   end (e.g. book appointment: pick service → pick slot → confirm → success).
5. **Detail screen** (rolled pattern) — one representative entity from the pack.
6. **States**: empty, loading (skeleton), error, and success feedback designed for
   home + the core flow. Rolled empty-state style.

Rules while building:

- Navigation and gestures per `references/navigation-gestures.md`; primary actions in
  the bottom 60% of the screen; destructive actions never adjacent to primary.
- Components from `references/components.md`, restyled by roll tokens.
- Motion per `references/motion.md`, personality per the roll; respect reduced motion.
- Realistic fake data per `references/fake-data.md` — industry-plausible names, IDs,
  prices, times.
- Platform details per `references/platform-conventions.md` — status bar, back
  behavior, sheet grabbers, tab bar iconography.

## Phase 5 — Craft details

- Splash → home feels branded but fast (no 3-second logo worship).
- Pull-to-refresh or equivalent freshness affordance where the pack expects live data.
- Haptic annotations: note (as comments/labels) where taps would trigger haptics.
- Notification preview: design ONE push notification + its landing screen for the
  retention hook.
- Bilingual/RTL: mirror layouts, verify tab labels fit in both scripts.

## Banned (instant template-app markers)

Purple-gradient splash with blob mascot; 5 identical onboarding slides nobody reads;
bottom tab bar with 5 gray icons and no labels; FAB that duplicates a tab action;
lorem ipsum or "John Doe" data; login wall before showing any value (unless
enterprise/compliance pack demands it); hamburger menu as primary nav on consumer
apps; carousel dots for core content; disabled paste in OTP fields; body text under
15px; touch targets under 44pt; Inter-everywhere with zero brand type moment.

## Deliverable and stack

- **Prototype scope** (default): single self-contained `app.html` — device frames,
  embedded CSS + vanilla JS, tap-through navigation between screens, fake data inline,
  CDN fonts allowed. Plus `BRIEF.md`. No build step.
- **Production scope** (when asked): follow `references/production-expo.md`
  (Expo/React Native).
- Prototype must render correctly at actual device width too (open on a phone or
  375–430px viewport) — frames collapse to single-screen navigation.

## Phase 6 — Verify (do not declare done without this)

Follow `references/verification.md` completely. Minimum:

- [ ] Brief exists; every major choice traces to it
- [ ] Brand extracted and translated; splash/onboarding recognizably this client
- [ ] Mobile roll recorded; differs from last 3 registry entries (or overrides explained)
- [ ] Industry pack loaded; flows, home content, and fake data are industry-plausible
- [ ] The ONE opening job is answerable within one thumb reach on home
- [ ] Touch targets ≥ 44pt; body text ≥ 15px; contrast 4.5:1 (3:1 large)
- [ ] All states designed for home + core flow; one empty state shown naturally
- [ ] Tap-through works: onboarding → auth → home → core flow → detail and back
- [ ] Reduced motion respected; console clean; safe areas padded
- [ ] Registry appended after ship
