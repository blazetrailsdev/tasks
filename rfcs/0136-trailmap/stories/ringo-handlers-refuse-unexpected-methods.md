---
title: "ringo: handlers that act on any HTTP method check it, so a GET never writes"
status: in-progress
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#254
claim: "2026-12-05T20:39:09Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

The audit for trailmap#227 (btwebooks `main.go` at 76509fd) found ringo handlers that do their work on any HTTP method, with no `r.Method` check. A GET to them writes or spawns. That is why `ringo-readonly` has to be a path allowlist rather than "refuse non-GET". Spot checks: `/sessions/enroll` (`SessionStore.HandleSessionEnroll`), `/sessions/backfill` (`HandleBackfill`), `/spawnloop/cost/rescan` (`SessionCost.HandleRescan`), `/spawn` (`HandleSpawnTask`). By contrast, `/refresh-github`, `/drain` and `/pause` return 405 unless the method is POST.

## Acceptance criteria

- List every handler mounted in btwebooks `main.go` (public and internal mux) that changes state, and make each return 405 on any method but POST (or its intended verb), with a test per handler.
- After that, every GET ringo serves is side-effect free, and docs/deploy.md's audit table says so with the commit.
