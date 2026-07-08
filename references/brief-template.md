# BRIEF.md Template

Copy to the project output folder and fill every section before designing.

---

# Mobile Brief — {Client / App Name}

**Date:** {YYYY-MM-DD}
**Industry pack:** `references/industries/{industry}.md`
**Brand source:** {marketing site URL or supplied assets}
**Platform posture:** {iOS-first / Android-first / cross-neutral} — {reason}
**Output folder:** {path}

## Client summary

{2–3 sentences: who they are, what this app does for whom}

## Users

| Persona | Context | Primary need |
|---------|---------|--------------|
| {primary} | {on the move / seated / field} | |

**Primary persona for this build:** {persona}

## Core flows (3–5)

1. {flow}
2. {flow}
3. {flow}

**The ONE opening job:** {what 80% of opens are for — drives home screen}
**Retention hook:** {why they return; the notification designed}

## Existing brand

```
Existing brand: {hex colors}, {light/dark}, {type feel}
```

Logo source: {URL}

## Translated app tokens

| Token | Value | Derivation |
|-------|-------|------------|
| --tint | | brand hue, interactive register |
| --brand | | identity moments |
| --surface-0/1/2 | | |
| --ok / --warn / --danger | | brand register |
| --font-ui | | pack + roll |

## Mobile roll

```
Mobile roll: onboarding={n}, auth={n}, nav={n}, home={n}, cells={n}, detail={n}, colorMode={n}, type={n}, radius={n}, motion={n}, density={n}, emptyState={n}
```

Seed: {number}
Registry collision overrides: {none / list}
Manual overrides + reasons: {e.g. auth guest-first → biometric: healthcare privacy}

## Screen set

| # | Screen | Roll driver | States built |
|---|--------|-------------|--------------|
| 1 | Onboarding | onboarding={n} | |
| 2 | Auth | auth={n} | default/error/loading |
| 3 | Home | home={n} | default/empty/loading |
| 4–6 | Core flow: {name} | | success moment |
| 7 | Detail: {entity} | detail={n} | |

## Notification designed

Push: "{title} — {body}" → lands on {screen}

## Haptic legend

{list of data-haptic annotations used}

## Phase 6 — Verification log

| Check | Result | Pass |
|-------|--------|------|
| Tap-through all screens + back | | |
| Thumb zone: primary CTA bottom 60% | | |
| Touch targets ≥ 44pt | | |
| Body text ≥ 15px; +30% text survives | | |
| Contrast 4.5:1 / 3:1 large | | |
| Safe areas padded (47/34) | | |
| Reduced motion | | |
| Console clean | | |
| Real-width render (≤430px) | | |
| Fake data industry-plausible | | |

## Defects found and fixed

| # | Defect | Severity | Fix |
|---|--------|----------|-----|
| 1 | | | |

## Final checklist

- [ ] Brand translated; splash/onboarding recognizably this client
- [ ] Roll recorded; differs from last 3 registry entries
- [ ] ONE opening job answered in one thumb reach on home
- [ ] Core flow complete end-to-end with success moment
- [ ] States designed; one empty state shown naturally
- [ ] Registry appended
