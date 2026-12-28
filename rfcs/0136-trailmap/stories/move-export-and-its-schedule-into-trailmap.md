---
title: "Port export (DB to git) into trailmap, in place of the shell-out to the tasks CLI"
status: blocked
updated: 2026-10-12
rfc: "0136-trailmap"
cluster: null
packages: ["activerecord"]
deps: ["move-the-tasks-cli-into-trailmap"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Held: RFC 0136 cutover is gated behind a build-out phase — trailmap must reach full read-only parity with ringo (including the tmux surface), run a soak period as the fleet's dashboard, and grow app surface beyond parity before anything moves or is deleted. Unblock only when that phase's exit criteria are met."
closed-reason: null
---

## Context

The plan covers `ingest` (git to DB) but not its opposite, and `export` is
load-bearing. `src/export.ts` writes DB-owned fields back into story markdown
on an hourly timer, never in the mutation path — and its header explains what
that buys: it "is the whole reason the old repo's 27k status-flip commits go
away", giving state "a durable plaintext backup" without a commit per claim.

It also carries a property that must survive the move, currently guarded by a
test: export writes only DB-owned fields and ingest reads only markdown-owned
ones, so export's commits are inert to ingest. Break that and the two
directions ping-pong forever.

RFC 0393 moved the callers: trailmap runs the tasks CLI's `ingest` and `export` from its own checkout, on
the hourly schedule and on a tasks merge, and ringo's `webhook/tasksingest.go` is gone. What is left is
the TypeScript port of `export` itself, which replaces that shell-out.

## Acceptance criteria

- `export` runs inside trailmap without shelling out to the tasks CLI, writing the same DB-owned fields
  and producing the same `state: sync` commits, byte for byte.
- The anti-ping-pong property is preserved and still covered by a test.
- Export never runs in a mutation's request path.
