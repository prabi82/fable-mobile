# Phase 6 — Verification Protocol (Mobile)

Do not declare done without completing every section. Log results in BRIEF.md.

## 1. Tap-through test (gating)

Open `app.html` in a browser. Walk the full journey by tapping:

- [ ] Onboarding → (skip works) → auth → home
- [ ] Auth: validation errors show on bad input; loading state on submit; OTP paste works
- [ ] Home → core flow start → every step → success moment → back to home
- [ ] Home → detail screen → back
- [ ] Every tab reachable; active state correct; back never traps
- [ ] Sheets: open, scrim tap closes, content behind restores

## 2. Device-width matrix

### 390×844 frame (primary)

- [ ] Status bar zone (47px) and home indicator zone (34px) respected — nothing
      interactive inside them
- [ ] Primary CTA in bottom 60% (thumb zone)
- [ ] No horizontal scroll anywhere
- [ ] Tab labels fit, no truncation

### Real width ≤430px (open in responsive mode or a phone)

- [ ] Frames collapse to single-screen navigation
- [ ] All content still reachable

### 320px stress check

- [ ] Text wraps sanely; no clipped buttons

## 3. Ergonomics audit

- [ ] All touch targets ≥ 44×44pt (48pt+ if pack demands gloved/field use)
- [ ] Adjacent targets ≥ 8px apart
- [ ] Destructive actions not adjacent to primary; confirmed before executing
- [ ] Full-row tap areas on cells

## 4. Type and contrast

- [ ] Body ≥ 15px; captions ≥ 12px and never interactive
- [ ] Bump root font-size +30% — no clipped labels or broken layouts
- [ ] Contrast: body 4.5:1, large titles 3:1, tint-text 4.5:1, chips 4.5:1
- [ ] Dark mode rolled? Re-verify all pairs

## 5. States audit

- [ ] Home: default, empty, loading (skeleton matches geometry)
- [ ] Core flow: validation errors specific; success moment designed
- [ ] One region naturally demonstrates its empty state
- [ ] Offline expectation from the industry pack addressed (cached view or
      queued-sync state shown)

## 6. Brand and anti-generic check

Put screens next to a stock UI-kit template:

- [ ] Splash/onboarding/home recognizably THIS client (tint, type, voice)
- [ ] Anatomy differs from last 3 registry entries
- [ ] Module/screen names in industry vocabulary
- [ ] No banned patterns (SKILL.md list)
- [ ] Notification + landing screen designed

## 7. Motion and console

- [ ] Motion personality consistent with roll; one easing family
- [ ] `prefers-reduced-motion` collapses to fades; count-ups show final values
- [ ] Transform/opacity animations only
- [ ] DevTools console: zero errors

## 8. Fake data realism

- [ ] Locale-appropriate names; consistent entity ID formats
- [ ] Numbers consistent across screens
- [ ] Status distribution realistic
- [ ] Zero "John Doe", "Item 1", lorem ipsum

## 9. Defect log and sign-off

Record defects in BRIEF.md. Fix critical/medium before closing. Then:

```bash
node scripts/roll.mjs "Client Name" --append
```

Update the entry's `industry` and `paletteFamily` in `registry.json`.
