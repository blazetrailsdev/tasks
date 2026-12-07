---
title: "conduit-cpu-per-request-below-rails"
status: blocked
updated: 2026-12-07
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11232
claim: "2026-12-06T14:24:17Z"
assignee: "conduit-cpu-per-request-below-rails"
blocked-by: "awaiting the shipped-code rig pass (0e8c999018) and per-fix paired.sh runs"
closed-reason: null
---

## Context

On the bench rig (c7i.4xlarge, server alone on core 0, 4,000 VUs, tdsc 917f5a82), conduit on trails main 3947d46284 runs at 1185 µs of CPU per request against 1193 µs for the Rails submission on the same boot (trails#11121, perf db `rfc0271-paired-*`). trails is level with Rails on CPU, not ahead.

Each profiling round under RFC 0271 has found one or two allocation or call sites the port adds and Rails does not: `_plainDataClone`, the callbacks catch frame, the serialized-attribute walk. Together they were worth about 8% (`rfc0271-fixes-cpu`). The remaining overhead is likely the same kind: ruby-compat dispatch, wrapper layers and promise-per-await on the request path, not the Rails algorithms themselves.

The paired harness from trails#11121 (`scripts/bench/conduit/paired.sh`, `paired.mjs`) measures a change to ±1% CPU per request in three rounds (A/A noise floor, `rfc0271-paired-aa-cpu_us_per_req`).

## Acceptance criteria

- Take a CPU profile (`PASS=cpu`) of conduit on current main at 4,000 VUs on the rig and list the top ten self-time sites the port adds that have no Rails counterpart, each with its trails `file:line` and the Rails method it serves.
- For each site worth at least 1% of CPU per request, converge it toward the Rails shape or remove the added layer (never by adding a deviation), one story per site under RFC 0271, filed with the measurement.
- Measure each fix with `paired.sh` (3 rounds, old = main, new = fix) and record the paired difference as a perf-db comparison.
- Done when the solo rig run shows trails at least 10% below Rails on CPU per request on one boot, or when the profile shows no added site above 1%; record which.
