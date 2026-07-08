# Mobile Pack — Manufacturing & Industrial

**Slug:** `manufacturing-industrial`
**App types:** Shift supervisor apps, machine-status monitors, maintenance work-order apps, QC capture

## Users and the ONE opening job

- **Supervisor:** line status NOW — running/idle/down at a glance
- **Maintenance tech:** my work orders today
- **QC inspector:** capture inspection results fast

## Core flows (pick 3–5)

1. Line status board → machine detail → downtime reason entry
2. Work order: accept → parts checklist → complete with photos + time
3. QC inspection: sample entry → pass/fail per spec → flag batch
4. Shift handover notes
5. Andon/alert acknowledge

## Home screen content

Live line-status tiles (running/idle/down with reason) → my open work orders →
shift KPIs strip (output vs plan, downtime min).

## Notification strategy

Downtime alerts, work-order assignments, andon escalations, PM due reminders.
Design the machine-down alert + its acknowledge landing.

## Offline expectations

Factory floors have dead zones: capture flows work offline, sync visibly. Big
sync-state indicator.

## Fake data

Machines `LINE-3-EXT-02`, lots `LOT-26-08842`, work orders `WO-4471`, shifts A/B/C,
downtime codes (changeover, jam, material), realistic rates. Monospace for codes.

## Aesthetic notes

Gloved-hand, glare, noise: 48pt+ targets, high contrast, huge status colors,
compact-but-large-type paradox resolved by cutting decoration entirely.
Instant-utilitarian motion. Android-first typical. Dark mode legitimate for
control-room contexts.

## Trust cues

Sync status, signed actions (name + timestamp), calibration-due warnings.
