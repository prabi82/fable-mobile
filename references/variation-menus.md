# Variation Menus — 12 Mobile Axes

Deterministic roll. Seed = sum of char codes in client/app name (case-sensitive).
For each axis: `pick = (seed + offset) % N`.

| Axis | Offset | N |
|------|--------|---|
| onboarding | 0 | 6 |
| auth | 11 | 5 |
| nav | 23 | 6 |
| home | 37 | 7 |
| cells | 53 | 5 |
| detail | 71 | 5 |
| colorMode | 89 | 4 |
| type | 101 | 8 |
| radius | 113 | 4 |
| motion | 127 | 5 |
| density | 139 | 3 |
| emptyState | 151 | 4 |

Or run: `node scripts/roll.mjs "App Name"`.
Combined space ≈ 20 million combinations.

**Collision rule:** compare each axis against the last 3 entries in `registry.json`.
On collision: `(pick + 1) % N`, note `Override: {axis} collision` in BRIEF.md.
The script does this automatically.

---

## Onboarding archetype (N=6)

0. **Value swiper cards** — 2–3 swipeable benefit cards, page dots, skip always visible
1. **Progressive single-benefit** — one full-screen benefit per launch stage, revealed
   contextually rather than upfront
2. **Skip-to-auth minimal** — logo + one line + sign-in; the product IS the onboarding
3. **Interactive demo-first** — a touchable sample of the core feature before any signup
4. **Personalization quiz** — 2–3 quick preference questions that visibly shape the home
5. **Brand splash then auth** — cinematic brand moment (≤2s) straight into auth

All archetypes: skippable, max 3 beats, progress affordance, no feature-list walls.

## Auth pattern (N=5)

0. **Phone OTP-first** — phone number → 6-digit code; social/email as secondary links
1. **Email + social** — email/password with Apple/Google buttons above the fold
2. **Biometric-forward** — Face/Touch ID prompt on return visits; first-run email or phone
3. **Guest-first deferred** — browse without account; auth gate only at the value moment
   (booking, checkout, save)
4. **SSO/enterprise** — company email → SSO redirect; for staff/field-ops apps

## Navigation (N=6)

0. **Bottom tabs ×3** — three destinations max, labels always on
1. **Bottom tabs ×5** — five destinations, labels on, center is NOT a dupe action
2. **Tabs + center action** — 4 tabs around one raised primary-action button (only when
   the pack has a true creation action: book, scan, add)
3. **Top segmented + gestural** — segmented control under a large title; horizontal
   swipe between segments
4. **Stack-first minimal** — single root screen, everything pushes; suits single-job
   utility apps
5. **Bottom sheet hub** — persistent mini-sheet as command center over a content canvas
   (maps, media); expands to full menu

## Home archetype (N=7)

0. **Scrolling feed** — vertically scrolling stream of cards/updates
1. **Card-stack dashboard** — stacked summary cards, each opening a module
2. **Hero action + list** — one dominant action block up top, recent/relevant list below
3. **Map-first** — map canvas with overlaid controls and a results sheet
4. **Search-first** — search bar as the hero, categories/recents beneath
5. **Timeline/agenda** — today-centric chronological view
6. **Grid catalog** — visual browse grid, 2-col, filters pinned

## List cell treatment (N=5)

0. **Flat divider rows** — full-width rows, hairline dividers, chevrons
1. **Soft cards with gap** — carded cells, 8–12px gaps, subtle raise
2. **Edge-to-edge image rows** — media-led rows, text overlaid or beneath
3. **Compact dense rows** — two-line rows, small leading icons; ops/staff tools
4. **Oversized feature cards** — near-square cards, one per viewport-and-a-half

## Detail screen pattern (N=5)

0. **Hero collapse header** — large media/title header that collapses on scroll into a
   compact bar
1. **Tabbed sections** — sticky tab row under the header (Overview / Details / Reviews)
2. **Sheet over context** — detail opens as a tall sheet over the parent (map, list)
3. **Long-scroll sectioned** — single scroll with clear section headers, TOC optional
4. **Media top, action bar pinned** — media/summary up top, sticky bottom action bar
   (price + CTA)

## Color mode (N=4)

0. **Light** — tinted light surfaces
1. **Dark** — tinted dark surfaces; justify vs brand and context (media, evening use)
2. **System-adaptive** — build both, demo toggle in prototype
3. **Brand-immersive headers** — brand-colored headers/hero zones over neutral body

## Typography (N=8)

Body face for the app; display moments may add weight/size, not a second family
(mobile restraint). Filter by industry pack; roll is the tiebreaker.

0. System native stack (SF/Roboto via system-ui) — always safe, pair with strong type scale
1. Plus Jakarta Sans
2. Outfit
3. DM Sans
4. Work Sans
5. Archivo
6. Instrument Sans
7. Source Sans 3

Numbers: tabular numerals for prices, counters, timers — non-negotiable.

## Radius language (N=4)

0. **Sharp 4** — utilitarian, technical
1. **Soft 12** — contemporary default
2. **Round 20** — friendly consumer
3. **Mixed** — cards 16–20, controls 8; deliberate contrast

## Motion personality (N=5)

0. **Spring playful** — overshoot springs, bouncy sheets; consumer/social/fitness
1. **Fluid subtle** — smooth 250–350ms eases, no overshoot; premium default
2. **Instant utilitarian** — ≤150ms, near-zero choreography; field ops, pro tools
3. **Cinematic reveals** — staged entrances on key screens, shared-element feel
4. **Calm fade-only** — opacity transitions only; healthcare, reading, mindfulness

See `references/motion.md` for implementations. Reduced motion always collapses to 4.

## Density (N=3)

0. **Comfortable** — 56–64px cells, 16px gutters
1. **Compact** — 44–52px cells, 12–16px gutters; data-heavy staff tools
2. **Spacious** — 72px+ cells, 20px gutters; consumer premium

## Empty-state style (N=4)

0. **Typographic** — quiet headline + one line + action
1. **Subtle line art** — single-stroke illustration in brand tint
2. **Data-ghost skeleton** — faded preview of future content
3. **Action-first CTA** — the button leads, explanation secondary

---

## Manual roll worked example

App "Acme Clinic": seed = 1000.

- onboarding = (1000+0) % 6 = 4 → personalization-quiz
- auth = (1000+11) % 5 = 1 → email-plus-social
- nav = (1000+23) % 6 = 3 → top-segmented-gestural
- home = (1000+37) % 7 = 1 → card-stack-dashboard
- …continue for all 12 axes, then check registry collisions.
