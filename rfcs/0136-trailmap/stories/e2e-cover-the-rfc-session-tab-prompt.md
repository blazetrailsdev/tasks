---
title: "dashboard-e2e drives the RFC Session tab's prompt: first message starts, held, sent once live, restarted after a stall"
status: draft
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#244 made the RFC page's Session tab start on its first message:
`app/assets/javascripts/rfc-session.js` holds the message while the session
is `starting`, sends it once the state is `live`, and gives it back when a
start stalls (the server clears a start with no transcript after
`RFC_SESSION_START_TIMEOUT_MS`, `app/models/rfc-session.ts`, under a new
session id). Reads begun before a start or send are dropped (`generation`).
All of that is tested only in happy-dom (`test/assets/rfc-session-dom.test.ts`,
`rfc-session-failed-start-dom.test.ts`, `rfc-session-stale-read-dom.test.ts`).
`scripts/dashboard-e2e.ts` drives the dashboard and the pane page's prompt in
real Chrome, but never the RFC page.

## Acceptance criteria

- `scripts/dashboard-e2e.ts` opens an RFC page's Session tab against
  `scripts/lib/rfc-session-stub.ts` and types a first message: it asserts a
  start POST with no text, the box disabled with the held note, then a send
  with the text once the stub reports `live`, and the box cleared.
- A case where the stub writes no transcript: with the row's `updated_at`
  past the start timeout, the page gives the message back, and Enter posts a
  new start.
- The Session tab's key strip and scroll buttons are exercised once (a key
  reaches `/fleet/pane/<n>/keys`).
