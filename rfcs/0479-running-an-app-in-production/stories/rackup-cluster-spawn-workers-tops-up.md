---
title: "rackup cluster: re-fork any dead worker from check_workers' spawn_workers, as Puma does"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: server
packages: ["rackup"]
deps: ["vendor-puma-for-rackup-cluster-citations"]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12184
claim: "2027-01-01T20:51:39Z"
assignee: "pg-hex-hostaddr-and-tls-reset-message"
blocked-by: null
closed-reason: null
---

## Context

When a worker exits, the exit handler in `Cluster#spawnWorker` (`packages/rackup/lib/cluster.ts`)
re-forks it only if it had listened (or was killed by `timeoutWorkers`). A
worker that crashes before listening is logged as `exited before listening` and never
replaced, so the cluster runs short. Puma has no such guard:
`Cluster#check_workers` → `spawn_workers` (`puma-8.0.2/lib/puma/cluster.rb:70-90`,
`174-182`) tops the cluster back up to `@options[:workers]` on every check,
whatever the reason a worker died. trails#10986 added the `timedOut` flag only
to get past this guard.

## Acceptance criteria

- [ ] Drop the `listenedOnce` / `timedOut` gate. `checkWorkers` calls a
      `spawnWorkers` that fills empty slots up to `options.workers`, as Puma's does.
- [ ] The exit handler only records the exit (Puma's `wait_workers`).
- [ ] A test: a worker that exits before listening is replaced on the next check.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran with a worker that exits at once, `workers: 1` and a 0.2 s check interval. After 4 s the cluster had forked once and had no worker.
