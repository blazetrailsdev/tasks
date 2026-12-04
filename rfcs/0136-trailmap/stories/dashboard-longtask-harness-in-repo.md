---
title: "Keep the /dashboard long-task measurement harness in scripts/"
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

trailmap#224 and trailmap#242 each measured /dashboard's long tasks against live ringo with throwaway CDP scripts. Each run boots a production build, opens 3 terminals, records PerformanceObserver `longtask` entries for 15 s, and matches a CPU profile to each task. Neither script is in the repo, so the next regression of the "under 80 ms" bar (trailmap#242) can only be found by rebuilding the harness from scratch.

The harness in trailmap#242 drove a headless shell over `--remote-debugging-port`. It used `Page.addScriptToEvaluateOnNewDocument` for the observer, clicked `button[data-ui="expand"]` until 3 `pre[data-terminal]` existed, and ran `Profiler.start`/`stop` at a 200 µs sampling interval. It printed per-task top stacks and checked that each terminal ends at its bottom (`scrollHeight - scrollTop - clientHeight`).

## Acceptance criteria

- `scripts/dashboard-longtask.ts` (ruby-compat `getHttpAsync`/`env`, like `scripts/dashboard-e2e.ts`) takes the app URL, the CDP port, a width and a duration, and prints the long tasks, the longest one, and their attribution.
- README's "Running it" section says how to run it against live ringo (production boot, `RINGO_BASE` at btwhooks.web.1's bridge IP).
- Optional: a `--max <ms>` flag that exits non-zero, so a PR touching pane-loop.js can quote the result.
