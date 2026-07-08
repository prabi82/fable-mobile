# Fake Data Guide (Mobile)

Realistic data sells the prototype. "John Doe" and "Item 1" are banned.

## Global rules

1. **Names match locale.** Gulf client → Omani/Gulf + expat mix (Fatma Al Balushi,
   Salim Al Harthy, Priya Nair). Never all-Western names for a Muscat business.
2. **Entity IDs consistent** per format defined once: `RSV-2418`, `BKG-26-04412`,
   `MRN-08214`. Monospace or tabular rendering.
3. **Numbers internally consistent** across screens: home KPI matches list contents.
4. **Times cluster realistically:** activity recent, appointments in business hours,
   notifications timestamped plausibly ("2h ago").
5. **Currency matches market** with correct convention (OMR 3 decimals or match
   client site usage).
6. **Status distribution:** mostly good, some pending/warn, 1–2 critical. All-green
   looks fake.
7. **Quantities:** lists 5–8 items, feeds 4–6, upcoming 2–3. Mobile screens are small.

## Person identity by sensitivity

| Context | Format | Example |
|---------|--------|---------|
| Staff/practitioners | Full name + role | Dr. Anwar Al Busaidi |
| B2B entities | Company | Gulf Minerals SAOG |
| Consumers | First name + initial | Noor A. |
| Patients/students | First name + initial ONLY | Fatma A. |

## Notification samples (each design includes one push)

Format: app name · title · body · timestamp. Keep bodies ≤ 2 lines, actionable:

- "Your table for 4 is confirmed — Thu 7:30 PM at Al Angham"
- "MSCU 482913-7 cleared customs at Sohar. ETA to door: Tue"
- "A new report is available in your records" (healthcare: privacy-safe)
- "Pickup reminder: Wadi Shab 4x4 — tomorrow 06:30 from Crowne Plaza"

## Per-industry quick reference

See each industry pack's Fake data section for entity formats. Shared conventions:

| Industry | Key entity | Sample |
|----------|-----------|--------|
| hospitality-dining | `RSV-{4d}` | table for 4, Majlis Hall |
| logistics-shipping | `MSCU {6d}-{1d}` | Salalah Express, OMSLL |
| audit-finance-legal | `ENG-{yyyy}-{4d}` | VAT return due 28 Jul |
| construction-engineering | `WO-{4d}`, zones | Tower B L14, steel fixers 24 |
| healthcare-clinics | `MRN-{5d}` | Dr. Anwar, follow-up 45 min |
| real-estate | `MH-T2-{4d}` | 2BR, OMR 850/mo, viewing Sat |
| education | `STU-{yy}-{4d}` | G8-B, Term 2 |
| retail-ecommerce | `#1{4d}`, SKU | size M, out for delivery |
| tech-saas | masked keys | p95 412ms, ack by Salim |
| manufacturing-industrial | `LINE-{n}-XXX-{2d}` | changeover 28 min, shift B |
| tourism-culture | `BKG-{yy}-{5d}` | 8 pax, pickup 06:30 |
| personal-services | slot + staff | 45-min deep tissue, Layla |

## Chart/progress data

Sparklines and progress rings: 7–14 points, believable noise, one visible trend.
Streaks and package ratios mid-progress (7 of 10), never 0% or 100% everywhere.

## Empty-state seeding

One screen region should naturally show its designed empty state ("No lab results
pending") — it proves the state exists.
