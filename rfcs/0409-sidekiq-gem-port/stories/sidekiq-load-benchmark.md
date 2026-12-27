---
title: "Port sidekiqload and track the port's speed over time"
status: in-progress
updated: 2026-12-27
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: ["sidekiq"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: sidekiq#7
claim: "2026-12-27T20:58:06Z"
assignee: "sidekiq-load-benchmark"
blocked-by: null
closed-reason: null
---

## Context

Upstream's `bin/sidekiqload` (`vendor/sidekiq/v8.1.8/bin/sidekiqload`) enqueues 500,000 no-op jobs
and times the drain; `AJ=1` uses Active Job. The port has no equivalent, so nothing shows when a
change makes it slower. The operator ruled on 2026-12-27 that the purpose is tracking the port's own
regressions, not publishing a comparison with Ruby. The fuzzer is `sidekiq-differential-fuzzer`.

A first look on a busy machine (10,000 no-op jobs, concurrency 10, three rounds, Ruby without YJIT):
the port drained 4,800 to 5,300 jobs/s at 253 to 260 µs CPU per job; Ruby 3,800 to 4,000 at 256 to 276 µs.

## Acceptance criteria

- [ ] `bin/sidekiqload` is ported, with its options `COUNT`, `THREADS`, `AJ`, `LATENCY`, `GC` and `WARM`.
- [ ] A runner alternates rounds of the port and Ruby and records jobs/s, CPU per job, enqueue rate and RSS, with the git sha and the node and ruby versions, in a history that outlasts the worktree.
- [ ] The history can be listed, and a run compared with an earlier one.
- [ ] CPU per job is the headline number, since it moves least with other load on the machine. An A/A run records its noise before any threshold is set.
