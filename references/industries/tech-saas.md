# Mobile Pack — Tech & SaaS

**Slug:** `tech-saas`
**App types:** Companion apps to web SaaS, monitoring/on-call tools, team messaging, developer utilities

## Users and the ONE opening job

- **Companion app:** the ONE thing users need away from desk (approve, monitor, reply)
- **On-call tool:** current alerts and acknowledge
- Never mirror the whole web app — mobile is the triage surface

## Core flows (pick 3–5)

1. Alert/notification triage: list → detail → acknowledge/assign/mute
2. Approve requests (access, expenses, deploys)
3. Key metric glance: one dashboard card set, drill to chart
4. Quick reply/comment on items
5. Status page / system health check

## Home screen content

Needs-my-action queue first → key metric strip → recent activity. Empty
needs-action state is the GOOD state — design it to feel calm, not broken.

## Notification strategy

The app IS notifications: actionable pushes with approve/ack buttons, quiet-hours
respect, severity channels. Design the critical alert + its triage landing.

## Offline expectations

Read cache of recent items; actions queue with visible pending state.

## Fake data

Workspaces (Northbeam Labs), alerts with severity + timestamps ("p95 latency 412ms"),
request types, masked keys `sk_live_••••4f2a`. Relative timestamps ("4 min ago").

## Aesthetic notes

Dark mode strongly justified (on-call, evening). Monospace for IDs/logs. Compact
density; instant-utilitarian motion; sharp-to-soft radius. Brand tint from the
product's existing identity — never default purple.

## Trust cues

Sync freshness ("updated 30s ago"), environment badges (prod/staging), biometric
lock for approval actions.
