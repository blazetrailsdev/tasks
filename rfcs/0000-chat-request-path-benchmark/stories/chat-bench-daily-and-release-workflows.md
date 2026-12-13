---
title: "Chat bench: run beside conduit in the daily and release workflows"
status: draft
updated: 2026-12-13
rfc: "0000-chat-request-path-benchmark"
cluster: cutover
packages: [examples, scripts]
deps: [chat-bench-paired-rig-and-calibration]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`perf.yml` runs conduit daily and appends to `perf/history.jsonl` on `perf-data`.
`release-perf.yml` gates each `v*` tag on allocated bytes per request, and runs
paired rounds on the rig when `PERF_RIG_REGION` is set. Both benchmarks run for
two weeks so the series share commits.

## Acceptance criteria

- [ ] The daily run records a chat HTTP record and a chat cable record next to conduit's, each with its app and pass
- [ ] A failure in one app's job does not stop the other's record
- [ ] The release workflow reports chat's paired difference beside conduit's; conduit keeps the gate during the overlap
- [ ] When the older ref has no chat bench scripts, the release job says so and skips the chat comparison instead of failing
- [ ] The seed is cached by a key that changes with the seed script
- [ ] The PR records the date the overlap starts
