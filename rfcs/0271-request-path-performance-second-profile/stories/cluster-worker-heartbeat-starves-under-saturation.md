---
title: "A saturated rackup cluster worker misses its check-in and is killed"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11104
claim: "2026-12-04T17:49:14Z"
assignee: "callbacks-catch-frame-request-profile-measurement"
blocked-by: null
closed-reason: null
---

## Context

Measured 2026-12-04 (scripts/bench/conduit/README.md, "Worker memory and the cluster master"): one
conduit worker under `WEB_CONCURRENCY=1`, pinned to one CPU, driven by `ab -k -c 3900` with no
think time. After ~45,000 requests the master printed
`! Terminating timed out worker (Worker 0 failed to check in within 60 seconds)` and killed the
worker, which was still answering requests. The check-in is the `p<pid>` heartbeat written from a
`Thread` in `Node.run` (packages/rackup/lib/handler/node.ts, `workerCheckInterval` branch) and read
by `Cluster#run`'s monitor (packages/rackup/lib/cluster.ts). Puma's worker writes its check-in from
a dedicated thread that request load does not starve.

## Acceptance criteria

- Find why a busy worker's heartbeat does not reach the master within `workerTimeout`: the timer
  behind `rbFSleep`, the forked-pipe pump over IPC, or the master's monitor loop.
- A saturated worker that is still serving requests is not killed for a missed check-in; a
  regression test covers it.
