# Mobile Pack — Audit, Finance & Legal

**Slug:** `audit-finance-legal`
**App types:** Client portals (documents, engagements, invoices), partner/manager approval apps, timesheet apps

## Users and the ONE opening job

- **Client portal:** "what does my firm need from me?" — pending requests first
- **Partner app:** approvals queue and deadline exposure
- **Staff app:** timesheet entry and my task list

## Core flows (pick 3–5)

1. Upload requested documents: request list → camera/file → upload → confirmation
2. Review and approve (partner): item detail → approve/reject with note
3. Engagement status: timeline of milestones, next deadline
4. Invoice view and pay
5. Secure messages with the engagement team

## Home screen content

Pending actions (document requests, approvals) → next deadline card → active
engagements list → recent documents.

## Notification strategy

Deadline reminders (7d/1d), document-request pushes, approval-needed alerts.
Design the document-request notification + its upload landing screen.

## Offline expectations

Read-only caching of documents viewed; uploads queue offline with clear pending state.

## Fake data

Clients as entities (Gulf Minerals SAOG), engagement codes `ENG-2026-0142`, filing
types (VAT return, statutory audit), deadlines clustered at quarter-ends. Amounts in
professional-fee ranges. Person identity: role + name (Partner: S. Al Lawati).

## Aesthetic notes

The most restrained pack: light institutional surfaces, navy-register tint, sharp or
subtle radius, calm-fade or fluid-subtle motion. No playful illustration. Auth:
biometric-forward or SSO fits; a login-before-value gate is ACCEPTABLE here
(confidentiality) — override guest-first if rolled, and say so.

## Trust cues

Face ID prompt, encryption/confidentiality note on documents, audit trail timestamps,
firm license number in settings/about.
