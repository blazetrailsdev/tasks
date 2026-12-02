---
title: "rails/: RfcSession and RfcSessionsController, the Session tab's endpoints"
status: blocked
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: "2026-12-02T04:26:27Z"
assignee: "deploy-ringo-pr-trust-grant"
blocked-by: "Waits on trailmap#232 (rfc-page-discussion-session-tab): rails/ has no rfc_sessions table, routes or tab markup on main until it merges. Port is written against #232's head on branch rails-twin-rfc-session-endpoints-on-232 (full rails suite green, tandem SAME); rebase onto main and open the PR once #232 lands."
closed-reason: null
---

## Context

The RFC page's Session tab landed on the trails side with its model and JSON
controller (`app/models/rfc-session.ts`, `app/controllers/rfc-sessions-controller.ts`).
`rails/` draws the same tab and has the `rfc_sessions` table and the three
routes, but no `RfcSession` and no `RfcSessionsController`: the port did not
fit the PR's size ceiling (`rails/DEVIATIONS.md`, "The RFC page's Session tab
is drawn on both sides; its endpoints are trails-only").

The port is already written and passing (7 tests) on the trailmap branch
`rails-twin-rfc-session-endpoints`, one commit on top of the tab's commit.

## Acceptance criteria

- `rails/app/models/rfc_session.rb`, `rails/app/controllers/rfc_sessions_controller.rb`
  and `rails/test/controllers/rfc_session_test.rb` land, from that branch or rewritten.
- `GET /rfc/<id>/session/state`, `POST /rfc/<id>/session/messages` and
  `GET /rfc/<id>/spawns` answer the same JSON in both apps against the ringo stub.
- The DEVIATIONS.md entry is removed.
