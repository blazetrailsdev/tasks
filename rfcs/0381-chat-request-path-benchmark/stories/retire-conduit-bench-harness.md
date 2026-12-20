---
title: "Move the release gate to chat and delete the conduit harness"
status: closed
updated: 2026-12-20
rfc: "0381-chat-request-path-benchmark"
cluster: cutover
packages: [examples, scripts]
deps: [chat-bench-daily-and-release-workflows, rebench-tail-latency-on-one-boot]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Out of scope: operator ruled 2026-12-20 that RFC 0381 does not remove or alter the conduit bench; conduit and chat both stay."
---

## Context

The operator ruled on 2026-12-13: overlap for about two weeks, then delete
`scripts/bench/conduit` and keep `examples/conduit` as an example app. RFC 0375's
targets are conduit figures, so `rebench-tail-latency-on-one-boot` comes first.

## Acceptance criteria

- [ ] At least 14 consecutive days in `perf/history.jsonl` have both a conduit and a chat record
- [ ] The release gate is chat's allocated bytes per request, at the calibrated threshold
- [ ] `scripts/bench/conduit` and the twelve-dollar challenge checkout are gone from the repo and both workflows
- [ ] conduit's measured settings and findings move to `examples/conduit/README.md`, whose links to the harness are updated
- [ ] `scripts/ci/pr-scope.sh`'s expectations use a path that still exists
- [ ] Existing records on `perf-data` are kept
- [ ] `examples/conduit` still builds, starts and type-checks in CI
