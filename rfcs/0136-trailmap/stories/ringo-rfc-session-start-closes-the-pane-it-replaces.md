---
title: "ringo: an RFC session start under a new session id closes the pane it replaces"
status: blocked
updated: 2026-12-06
rfc: "0136-trailmap"
cluster: null
packages: []
deps:
  - ringo-rfc-discussion-sessions
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: "fix done on btwebooks branch trailmap-deploy-script-and-rfc-restart (c8c6a49), unpushed; mark done once ringo deploys it"
closed-reason: null
---

## Context

trailmap#244 starts a stalled RFC session again: when Claude writes no
transcript within three minutes of `POST /rfc-session/start`, trailmap gives
the RFC a new session id and asks ringo to start it. ringo's `Start`
(btwebooks `webhook/rfcsession.go`) then replaces `sessions[slug]` with the new session,
so the stalled pane is no longer tracked: `Reap` walks only `sessions`, so it
never parks or kills that pane, and the pane stays open indefinitely.

The restart comes from `one-terminal-input-for-every-live-pane` (trailmap#244),
which is still in progress, so there is no restart code on trailmap main yet.
This ringo fix can land first: without the restart, it changes nothing.

## Acceptance criteria

- `Start` for a slug whose tracked session has a different session id and a
  live pane closes that pane without blocking: it sends `/exit` to the old
  pane, schedules the kill-pane for after the grace period (as `park` does),
  and spawns the new session right away. `Start` must not wait out the grace
  period, so trailmap's `/rfc-session/start` latency stays the same.
- A test in btwebooks `webhook/rfcsession_test.go` starts a slug under one id,
  then under another, and asserts that `Start` returns before the grace period
  ends, that `/exit` was sent to the first pane, that the first pane is killed
  once the grace period passes, and that the second pane is live.
- `Start` under the same id with a live pane still reuses it, unchanged.
