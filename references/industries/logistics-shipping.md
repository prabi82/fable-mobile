# Mobile Pack — Logistics & Shipping

**Slug:** `logistics-shipping`
**App types:** Client shipment tracking, driver/courier apps, warehouse scanning, sales quoting

## Users and the ONE opening job

- **Client app:** "where is my cargo?" — tracking status front and center
- **Driver app:** today's route and next stop
- **Ops field app:** scan and update shipment milestones

## Core flows (pick 3–5)

1. Track shipment: search/scan B/L or container → milestone timeline → documents
2. Request a quote: origin/destination → cargo details → submit → quote received
3. Driver: route list → stop detail → proof of delivery (photo + signature)
4. Document access: download B/L, invoice, customs docs
5. Notifications center: exception alerts (customs hold, delay)

## Home screen content

Active shipments list with status chips → exceptions surfaced first → quick track
(paste/scan number) → recent quotes.

## Notification strategy

Milestone pushes (departed, arrived, cleared, out for delivery), exception alerts
with action links. Design the "customs hold" alert + landing screen.

## Offline expectations

Driver app: route and POD capture must work offline, sync later — show sync-state
badges. Client app: last-known statuses cached.

## Fake data

Container `MSCU 482913-7`, B/L `MAEU-2026-118842`, vessels (Salalah Express), ports
as UN/LOCODE + name, ETAs within 2–6 weeks, weights in kg/tons. Monospace for IDs.

## Aesthetic notes

Institutional light theme; status chips carry the color; compact density for ops,
comfortable for client app. Motion: instant-utilitarian for driver/ops tools.
Timeline/milestone visual is the signature component.

## Trust cues

Verified-document badges, customs status, sync-state indicator on field apps.
