---
title: "Serve the task-domain /spawnloop/* reads as JSON, gated against ringo"
status: blocked
updated: 2026-10-12
rfc: "0136-trailmap"
cluster: null
packages: ["activerecord"]
deps:
  - move-the-work-queues-into-the-database
  - move-tracker-state-into-the-database
  - move-deploys-and-sweeps-into-the-database
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Four of its six endpoints (config, crons, velocity, velocity/week) return ringo-only state and the other two (rfcs, backlog) carry ringo-only fields (marks, stalled, enabled, max_loc), so byte-identical output needs that state in a database trailmap reads first: move-the-work-queues-into-the-database, move-tracker-state-into-the-database, move-deploys-and-sweeps-into-the-database."
closed-reason: null
---

## Context

ringo's own dashboard JavaScript calls a family of `/spawnloop/*` read
endpoints — `/spawnloop/rfcs`, `/spawnloop/backlog`, `/spawnloop/config`,
`/spawnloop/crons`, `/spawnloop/velocity`, `/spawnloop/velocity/week`,
`/spawnloop/cost`, `/spawnloop/parity`, `/spawnloop/grades`,
`/spawnloop/audits` — served from `webhook/spawnloop.go`. RFC 0136 already
replaced the two list pages those JS shells backed, but the endpoints
themselves are still the interface anything else consumes.

Phase B: trailmap serves the task-domain ones as JSON so a consumer can be
pointed at either process and get identical bytes. That is what makes the
phase F deletion provable rather than hopeful.

## Acceptance criteria

- The task-domain endpoints (`rfcs`, `backlog`, `config`, `crons`, `velocity`,
  `velocity/week`) are served by trailmap with byte-identical JSON to ringo's,
  over the live database.
- The `stats.db`-backed ones (`cost`, `parity`, `grades`) are explicitly out of
  scope and stay Go-only; say so in the PR.
- A gate script diffs both processes' output for every endpoint in scope and
  fails on any difference.
- Nothing in ringo changes.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. The story was to prove the read models could be deleted from ringo. ringo commit `8cfc9cb` deleted them, and `/graphs/velocity` reads trailmap's `/events`, so two processes no longer compute the velocity answers. `config` and `crons` are ringo's own state. The operator decides whether trailmap still needs these endpoints; RFC 0136 and the soak story list them.
