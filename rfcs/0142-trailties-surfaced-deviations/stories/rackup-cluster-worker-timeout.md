---
title: "rackup-cluster-worker-timeout"
status: in-progress
updated: 2026-12-01
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10986
claim: "2026-12-01T21:55:41Z"
assignee: "rackup-cluster-worker-timeout"
blocked-by: null
closed-reason: null
---

# rackup cluster: port Puma's worker check-in (worker_timeout / worker_boot_timeout)

## Context

The `Cluster` primary (`packages/rackup/lib/cluster.ts`) re-forks a worker that
exits, but nothing notices a worker that is alive and hung. Puma does: every
worker's stat thread writes `p<pid>` to `@worker_write` each
`worker_check_interval` (`puma-8.0.2/lib/puma/cluster/worker.rb:125-145`), the
primary records it as `@last_checkin` (`cluster/worker_handle.rb:57-86`), and
`Cluster#check_workers` → `#timeout_workers` (`cluster.rb:174-182`,
`cluster.rb:612-624`) SIGKILLs any worker past
`last_checkin + (booted? ? worker_timeout : worker_boot_timeout)`
(`worker_handle.rb:95-101`). Defaults: interval 5, timeout 60, boot timeout 60
(`configuration.rb:176-180`). `DSL#worker_timeout` refuses a value at or under
the interval (`dsl.rb:1198-1207`).

The node:cluster fork (`ruby-compat/lib/kernel-fork.ts` `rbClusterFork`) carries
no pipe, so it needs the `pipes` argument `rbFFork` already takes.

Found running trailmap: a single-process `trails server` stopped answering for
14 minutes with no recovery. Note Puma's check-in runs off the request path, so
it catches a blocked event loop, not a request that never resolves.

## Acceptance criteria

- `rbClusterFork` takes `pipes` as `rbFFork` does; the worker reaches them via `rbForkedPipe`.
- A cluster worker writes `p<pid>` every `workerCheckInterval`; the primary kills
  one that misses `workerTimeout`, or fails to listen within `workerBootTimeout`,
  logging Puma's `! Terminating timed out worker (...)` line, and re-forks it.
- DSL `workerCheckInterval` / `workerTimeout` / `workerBootTimeout`, with Puma's
  defaults and its interval check.
- Tests: a worker that blocks its loop is replaced; one that never listens is replaced.
