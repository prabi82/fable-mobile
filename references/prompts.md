# Prompt Templates

Optimal invocation prompts. One fresh agent session per client — chained sessions
converge on house style.

---

## Cursor (recommended)

```
Read and follow the fable-mobile skill from start to finish.

Client / App: {Company or App Name}
Brand source: {marketing site URL}
Industry: {industry slug or "detect from site"}
Primary persona: {consumer / staff / field — or "recommend"}
Platform posture: {iOS-first / Android-first / cross-neutral — or "recommend"}
Output folder: skill-tests/{slug}-mobile/

Requirements:
1. Phase 0: extract brand (extract-palette.mjs), load references/industries/{industry}.md
2. Phase 1: users, core flows, the ONE opening job, retention hook in BRIEF.md
3. Run: node scripts/roll.mjs "{Name}" — record roll + overrides
4. Build app.html: device frames, tap-through onboarding → auth → home → core flow →
   detail, realistic fake data per references/fake-data.md
5. Design states (empty/loading/error/success) for home + core flow
6. Design ONE push notification + its landing screen
7. Phase 6: follow references/verification.md — tap-through, thumb zones, targets,
   contrast, reduced motion
8. Append to registry.json when done

Report: brief summary, translated tokens, mobile roll, defects fixed.
```

---

## Paperclip issue

**Title:** Design {App Name} mobile app UX/UI prototype

**Description:**
```
Design the mobile app experience for {Company} using the fable-mobile skill (attached).

Brand source: {URL}
Industry: {slug}

Deliverables:
- skill-tests/{slug}-mobile/app.html  (device-frame, tap-through prototype)
- skill-tests/{slug}-mobile/BRIEF.md

Mandatory:
- Brand-translated tokens (tint, surfaces, semantic in brand register)
- Mobile roll from scripts/roll.mjs with registry collision check
- Industry-true flows, home content, and fake data
- Touch targets 44pt+, body text 15px+, thumb-zone CTAs, safe areas
- All states designed; one push notification + landing
- Browser tap-through verification before closing the issue
```

**Agent skills:** `fable-mobile`, `agent-browser`

---

## Generic agent (minimal)

```
You have the fable-mobile skill. Design the mobile app for {Company}
({brand URL}, {industry}). Output app.html (device frames, tap-through) + BRIEF.md.
Translate their brand. Roll structure. Realistic fake data. Verify by tapping through.
```

---

## Production scope add-on

```
Scope: production (Expo / React Native, expo-router)
Follow references/production-expo.md after prototype approval.
```

---

## The fable family

| Skill | Surface | Repo |
|-------|---------|------|
| fable-redesign | Marketing websites | github.com/prabi82/fable-redesign |
| fable-dashboard | Admin logins + dashboards | github.com/prabi82/fable-dashboard |
| fable-mobile | Mobile app UX/UI | github.com/prabi82/fable-mobile |

When a client needs multiple surfaces, run each skill in a SEPARATE session and paste
the same `Existing brand:` line into each prompt — one brand, consistent across
surfaces, without structural echoing.

---

## Paperclip skill import

Company Skills → source field:

```
https://github.com/prabi82/fable-mobile
```
