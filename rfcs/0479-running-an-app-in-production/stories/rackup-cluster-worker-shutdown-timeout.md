---
title: "rackup cluster: port worker_shutdown_timeout's TERM-to-KILL escalation"
status: in-progress
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: server
packages: ["rackup"]
deps: ["rackup-cluster-spawn-workers-tops-up"]
deps-rfc: []
est-loc: 90
priority: null
pr: trails#12210
claim: "2027-01-02T10:51:40Z"
assignee: "pg-parameter-statuses-survive-a-passed-over-host"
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

## Acceptance criteria

- [ ] DSL `workerShutdownTimeout`, plus `DEFAULTS.workerShutdownTimeout = 30`.
- [ ] The worker handle records `firstTermSent`. A `term` past the timeout switches the signal to KILL.
- [ ] `stopWorker` / `stop` re-send `term` while waiting, as `stop_workers` does.
- [ ] A test: a worker that traps TERM is killed after the timeout.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran with a worker that ignores TERM. 8 s after `stop()`, the stop had not finished and the worker was alive.

It follows `rackup-cluster-spawn-workers-tops-up`, which changes the same worker record and exit handler.
