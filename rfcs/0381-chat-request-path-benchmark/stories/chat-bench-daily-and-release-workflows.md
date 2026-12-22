---
title: "Chat bench: add chat to the release workflow and drop the daily run"
status: in-progress
updated: 2026-12-22
rfc: "0381-chat-request-path-benchmark"
cluster: cutover
packages: [examples, scripts]
deps: [chat-bench-paired-rig-and-calibration]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11695
claim: "2026-12-21T23:04:34Z"
assignee: "chat-bench-daily-and-release-workflows"
blocked-by: null
closed-reason: null
---

## Context

`perf.yml` runs conduit daily and appends to `perf/history.jsonl` on `perf-data`.
`release-perf.yml` gates each `v*` tag on allocated bytes per request, and runs
paired rounds on the rig when `PERF_RIG_REGION` is set. The operator ruled on
2026-12-20 that performance is measured on releases only: chat is added to the
release workflow as a separate job, and the daily run is removed for both benches.
Conduit's release job, records and gate are otherwise unchanged.

## Acceptance criteria

- [ ] The daily schedule is removed: `perf.yml` is deleted, or keeps no `schedule` trigger, for conduit and chat alike; existing `perf-data` records are kept
- [ ] Each release records a chat HTTP record and a chat cable record, each with its app and pass
- [ ] A failure in one app's release job does not stop the other's result
- [ ] The release workflow reports chat's paired difference beside conduit's; conduit's gate is unchanged, and chat's check is report-only until calibrated
- [ ] When the older ref has no chat bench scripts, the release job says so and skips the chat comparison instead of failing
- [ ] The seed is cached by a key that changes with the seed script
- [ ] Apart from removing the daily run, the diff touches no conduit job, step, script or record field
