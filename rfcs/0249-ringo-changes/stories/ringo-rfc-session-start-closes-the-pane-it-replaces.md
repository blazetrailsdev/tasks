---
title: "ringo: an RFC session start under a new session id closes the pane it replaces"
status: draft
updated: 2026-12-04
rfc: "0249-ringo-changes"
cluster: rfc-sessions
packages: []
deps:
  - ringo-rfc-discussion-sessions
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#244 starts a stalled RFC session again: when Claude writes no
transcript within three minutes of `POST /rfc-session/start`, trailmap gives
the RFC a new session id and asks ringo to start it. ringo's `Start`
(`webhook/rfcsession.go`) then replaces `sessions[slug]` with the new session,
so the stalled pane is no longer tracked: `Reap` walks only `sessions`, so it
never parks or kills that pane, and the pane stays open indefinitely.

## Acceptance criteria

- `Start` for a slug whose tracked session has a different session id and a
  live pane closes that pane (as `park` does: `/exit`, then kill-pane after
  the grace period) before it spawns the new one.
- A test in `webhook/rfcsession_test.go` starts a slug under one id, then
  under another, and asserts the first pane is closed and the second is live.
- `Start` under the same id with a live pane still reuses it, unchanged.
