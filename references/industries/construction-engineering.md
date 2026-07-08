# Mobile Pack — Construction & Engineering

**Slug:** `construction-engineering`
**App types:** Site engineer field apps, daily-log capture, snag/inspection apps, client progress viewers

## Users and the ONE opening job

- **Site engineer:** today's tasks and open items on MY site
- **Inspector:** run an inspection checklist with photos
- **Client viewer:** project progress at a glance

## Core flows (pick 3–5)

1. Daily log: weather/manpower/activities → photos → submit
2. Raise a snag/issue: photo → locate on plan → assign → track
3. Inspection checklist: item-by-item pass/fail + photo evidence → sign-off
4. RFI view and respond
5. Progress photos timeline per zone

## Home screen content

My site selector → today's tasks/inspections → open snags count by severity →
recent activity feed.

## Notification strategy

Assignment alerts, RFI responses, inspection due reminders, safety bulletins.
Design the snag-assigned notification + its detail landing screen.

## Offline expectations

CRITICAL: sites have poor connectivity. All capture flows (logs, snags, checklists,
photos) work fully offline and sync visibly. Sync-state UI is a first-class component.

## Fake data

Projects (Muscat Expressway Package 3), drawings `STR-DWG-2104-R2`, work orders
`WO-4471`, trades and counts (steel fixers 24), zones (Tower B L14). Timestamps in
working hours.

## Aesthetic notes

High-glare legibility: strong contrast, large targets (gloved hands — 48pt+),
compact-to-comfortable density, instant-utilitarian motion, sharp radius. Android-first
posture typical. Camera is a primary input — capture buttons prominent.

## Trust cues

Sync status, signed-off badges with name/time, HSE notice acknowledgment.
