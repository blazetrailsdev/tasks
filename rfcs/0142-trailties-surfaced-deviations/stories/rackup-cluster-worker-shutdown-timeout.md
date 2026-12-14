---
title: "rackup cluster: port worker_shutdown_timeout's TERM-to-KILL escalation"
status: draft
updated: 2026-12-01
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["rackup"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Cluster#stopWorker` in `packages/rackup/lib/cluster.ts` sends TERM and waits forever for the exit.
Puma's `WorkerHandle#term` (`puma-8.0.2/lib/puma/cluster/worker_handle.rb:103-113`)
escalates to KILL once `worker_shutdown_timeout` (default 30,
`configuration.rb:179`; DSL `dsl.rb:1235-1236`) has passed since the first TERM,
and `Cluster#stop_workers` (`cluster.rb:33-46`) re-sends `term` while
it waits on the workers. So a worker that ignores TERM blocks restart and stop indefinitely.

## Converged shape

- DSL `workerShutdownTimeout`, plus `DEFAULTS.workerShutdownTimeout = 30`.
- The worker handle records `firstTermSent`. A `term` past the timeout switches the signal to KILL.
- `stopWorker` / `stop` re-send `term` while waiting, as `stop_workers` does.
- A test: a worker that traps TERM is killed after the timeout.
