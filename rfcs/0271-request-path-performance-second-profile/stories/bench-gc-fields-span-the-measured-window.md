---
title: "Conduit bench GC count and busy share span only the measured window"
status: done
updated: 2026-12-08
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11260
claim: "2026-12-08T14:11:13Z"
assignee: "bench-gc-fields-span-the-measured-window"
blocked-by: null
closed-reason: null
---

## Context

`scripts/bench/conduit/prof-hooks.mjs` keeps a `gc` array of every GC entry from process start. Since trails#11247 its `GCProfiler` restarts on the `SIGUSR2` that `run.sh` sends at measure start, but `gc` is not reset, so `summarize.mjs`'s `gc_count` and `gc_busy_pct` still include boot and the k6 warm-up. `gc_busy_pct` divides that by the measured window's CPU only (`usage_usec` after − before), so it overstates GC share, most on short or low-request runs.

## Acceptance criteria

- The `SIGUSR2` handler in `prof-hooks.mjs` also empties `gc` (`gc.length = 0`), so every GC field spans the measured window.
- The break in the `perf/history.jsonl` series is noted (README or the record's date), so later comparisons do not read it as a GC change.
