---
title: "A trails worker holds 2.8x the memory of a Puma worker"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: cluster-mode
packages: ["rackup", "examples"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11088
claim: "2026-12-04T12:46:32Z"
assignee: "cluster-worker-memory-is-2-8x-a-puma-worker"
blocked-by: null
closed-reason: null
---

## Context

Measured on 2026-12-02 on a c7i.4xlarge (8 physical cores): the twelve-dollar-server example at trails `804d3060dc`, each worker pinned to its own physical core with 2 GB per worker, k6 on four other cores, 90 s holds of the challenge's `bench/load.js`, against the Rails submission under Puma with the same worker count.

Each trails worker held 563-654 MB RSS under load, against about 240 MB per
Puma worker (which here does not preload the application, so that figure has
no copy-on-write sharing in it).

| Workers | Users  | trails peak | Rails peak |
| ------- | ------ | ----------- | ---------- |
| 1       | 4,000  | 739 MB      | 311 MB     |
| 2       | 8,000  | 1,476 MB    | 468 MB     |
| 4       | 16,000 | 2,623 MB    | 951 MB     |
| 4       | 32,000 | 2,895 MB    | 1,172 MB   |

A worker in single mode on the same build peaked at 551 MB, so the figure is
the application's own footprint, not a cluster cost.
`examples/twelve-dollar-server/start.sh` sets `--max-semi-space-size=64`,
which reserves young-generation space per process. What the rest is (JS heap,
compiled code, the SQLite page cache, buffers for 4,000 open sockets) has not
been measured.

## Acceptance criteria

- A breakdown of one worker's RSS at 4,000 users is recorded:
  `process.memoryUsage()` (heap used, heap total, external, array buffers),
  V8 heap-space statistics, and the SQLite cache size.
- The effect of `--max-semi-space-size` (16, 32, 64) on worker RSS and on
  CPU per request is measured, and the example's setting is the one the
  numbers support.
- Each contributor over 50 MB is either reduced or has a follow-up story
  naming it.
