---
title: "A conduit worker carries 200-300 MB of old-space garbage between major GCs"
status: in-progress
updated: 2026-12-05
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11148
claim: "2026-12-05T09:33:25Z"
assignee: "conduit-worker-old-space-garbage-headroom"
blocked-by: null
closed-reason: null
---

## Context

Measured 2026-12-04 (scripts/bench/conduit/README.md, "Worker memory and the cluster master"):
a single conduit worker at 1,000 keep-alive connections holds ~103 MB of live JS heap after a forced
full GC, but 434 MB `heapUsed` just before it, with `old_space` reserved at 163-240 MB. V8 lets
garbage build in old space until a major GC; that headroom is the largest single contributor to the
worker's ~700 MB peak RSS. Allocation per request (`PASS=alloc` in scripts/bench/conduit/run.sh)
drives how fast it fills.

## Acceptance criteria

- Measure `--max-old-space-size` (e.g. 256, 384) and V8's `--gc-interval`-free alternatives on worker
  peak RSS and CPU per request with `scripts/bench/conduit/run.sh`.
- Either set the value the numbers support in `examples/conduit/start.sh`, or reduce the bytes
  allocated per request in the top allocating functions and record the effect.
