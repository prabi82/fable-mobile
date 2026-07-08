# Mobile Pack — Healthcare & Clinics

**Slug:** `healthcare-clinics`
**App types:** Patient apps (booking, results, records), practitioner day-list apps, queue displays

## Users and the ONE opening job

- **Patient app:** "book or check my appointment" — next appointment card first
- **Practitioner app:** my day list with patient context

## Core flows (pick 3–5)

1. Book appointment: specialty → practitioner → slot → confirm
2. Check-in: arrive → tap check-in → live queue position
3. View results/reports: list → detail → download/share
4. Prescriptions/medication reminders
5. Pay invoice / insurance card wallet

## Home screen content

Next appointment card (date, practitioner, directions, check-in button when near) →
book action → pending results badge → medication reminders today.

## Notification strategy

Appointment reminders (24h/2h), queue-position updates, results-ready alerts
(privacy-safe wording: "A new report is available"). Design the results-ready
notification + its authenticated landing.

## Offline expectations

Appointment details and insurance card viewable offline; booking requires connection.

## Fake data

Patients: first name + initial ONLY (Fatma A.); MRN `MRN-08214`; practitioners with
titles (Dr. Anwar Al Busaidi — General Dentistry); appointment types; clinic hours
08:00–20:00. NO diagnosis details in sample data.

## Aesthetic notes

Calm and legible: spacious density, round or soft radius, calm-fade-only or
fluid-subtle motion, soft brand-register tint. Large type — older users. Auth:
biometric-forward after first login; privacy demands the gate (override guest-first,
note it).

## Trust cues

MOH license in about, biometric lock indicator on records, privacy line under
sensitive lists, data-source timestamps on results.
