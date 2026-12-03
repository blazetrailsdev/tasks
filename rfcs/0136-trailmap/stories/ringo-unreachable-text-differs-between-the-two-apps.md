---
title: "An unreachable ringo is worded differently by the trails app and the Rails twin"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#236
claim: "2026-12-02T23:16:58Z"
assignee: "a-same-second-audit-post-is-answered-as-a-replay-and-dropped"
blocked-by: null
closed-reason: null
---

## Context

Both apps answer 502 when ringo cannot be reached, but with different text, so
the same-output rule (CLAUDE.md, "`rails/` is the same site in Rails") does not
hold for that answer:

- trails: `lib/ringo-failure.ts:6-7` renders `ringo is unreachable: ${error.message}`.
  For a refused connection `fetch` throws a `TypeError` whose message is
  `fetch failed`; the errno is on `error.cause`.
- Rails: `rails/lib/fleet/relay.rb:97-98` renders `ringo is unreachable: #{e.message}`
  with the `SystemCallError`'s own message, e.g.
  `Failed to open TCP connection to host:port (Connection refused - connect(2) ...)`.

Every relay path shares these two helpers (the fleet controls, the pane
screen, the Session tab's `askRingo` / `RfcSession.ask_ringo` since
trailmap#233). Not measured against a live refused connection; read from the
two sources. The timeout text (`ringo did not answer in Ns`) already matches.

Expected: one wording on both sides for each cause (refused, DNS, reset, TLS),
taken from the errno rather than from either runtime's message.

## Acceptance criteria

- A refused connection to ringo answers the same status and body in both apps.
- A test on each side for a refused connection, with the same expected text.
- `script/tandem` against an unset-but-configured ringo (a closed port) reports SAME for `/rfc/<id>/spawns`.
