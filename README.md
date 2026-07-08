# fable-mobile

Agent skill bundle for designing brand-derived, industry-specific **mobile app UX/UI**
— onboarding, auth, navigation, home, core flows, detail screens, and states — never
the generic UI-kit app.

Third member of the fable family:

| Skill | Surface |
|-------|---------|
| [fable-redesign](https://github.com/prabi82/fable-redesign) | Marketing websites |
| [fable-dashboard](https://github.com/prabi82/fable-dashboard) | Admin logins + dashboards |
| **fable-mobile** | Mobile app UX/UI |

## What it does

- **Brand-translated:** extracts the client's real brand and concentrates it where
  mobile brands live — tint, splash, onboarding, empty states — over calm surfaces
- **Industry-true:** 12 mobile packs with core flows, home-screen content, notification
  strategy, offline expectations, and fake-data formats per industry
- **Structurally unique:** 12-axis deterministic roll (~20M combinations) + committed
  anti-sameness registry compared across projects
- **Mobile-native:** platform conventions (iOS/Android/cross), thumb-zone ergonomics,
  44pt targets, safe areas, gesture vocabulary, haptic annotations, reduced motion
- **Verifiable:** tap-through QA protocol — the prototype must actually navigate

## Repository structure

```
fable-mobile/
├── SKILL.md                          # Lean phase router — start here
├── registry.json                     # Anti-sameness memory
├── scripts/
│   ├── roll.mjs                      # 12-axis deterministic roll
│   └── extract-palette.mjs           # Brand color sampling
└── references/
    ├── variation-menus.md            # All 12 axes with labels
    ├── platform-conventions.md       # iOS/Android/cross decisions, safe areas, thumb zones
    ├── navigation-gestures.md        # Nav patterns, sheets, tap-through implementation
    ├── components.md                 # Device frame, cells, buttons, OTP, chips, toasts
    ├── motion.md                     # 5 motion personalities, haptic annotations
    ├── fake-data.md                  # Realistic per-industry sample data + notifications
    ├── accessibility.md              # Touch targets, dynamic type, contrast, RTL — gating
    ├── brief-template.md             # BRIEF.md template
    ├── verification.md               # Phase 6 tap-through QA protocol
    ├── production-expo.md            # Prototype → Expo/React Native migration
    ├── prompts.md                    # Invocation templates
    └── industries/                   # 12 mobile packs
        ├── hospitality-dining.md     #   flows, home content, notifications, offline
        ├── logistics-shipping.md
        ├── audit-finance-legal.md
        ├── construction-engineering.md
        ├── healthcare-clinics.md
        ├── real-estate.md
        ├── education.md
        ├── retail-ecommerce.md
        ├── tech-saas.md
        ├── manufacturing-industrial.md
        ├── tourism-culture.md
        └── personal-services.md
```

## Variation axes

onboarding (6) · auth (5) · nav (6) · home (7) · cells (5) · detail (5) ·
colorMode (4) · type (8) · radius (4) · motion (5) · density (3) · emptyState (4)

Seeded per client name; collisions with the last 3 registry projects auto-bump.

## Install

### Cursor

```
git clone https://github.com/prabi82/fable-mobile.git ~/.cursor/skills/fable-mobile
```

### Paperclip

Skills page → paste source:

```
https://github.com/prabi82/fable-mobile
```

Attach `fable-mobile` on your agent's Skills tab.

### skills.sh

```
npx skills add prabi82/fable-mobile
```

## Quick start

```bash
# Roll structure for a client
node scripts/roll.mjs "Acme Clinic"

# Extract brand colors from their logo
node scripts/extract-palette.mjs "https://example.com/logo.png"

# After shipping, append to registry
node scripts/roll.mjs "Acme Clinic" --append
```

Then invoke with a prompt from `references/prompts.md`.

## Deliverable

Default (prototype): self-contained `app.html` — device frames (390×844), tap-through
navigation across onboarding → auth → home → core flow → detail, fake data inline,
no build step — plus `BRIEF.md`. Production scope: `references/production-expo.md`.

## License

MIT
