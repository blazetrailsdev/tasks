---
title: "rackup cluster: one worker costs 10% more CPU per request than single mode"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: cluster-mode
packages: ["rackup"]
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

One worker in cluster mode cost more than the same build in single mode on the
same single core:

| Mode              | Users | CPU per request | p95   | p99   | Peak memory |
| ----------------- | ----- | --------------- | ----- | ----- | ----------- |
| single            | 4,000 | 1,197 us        | 12 ms | 77 ms | 551 MB      |
| cluster, 1 worker | 4,000 | 1,322 us        | 16 ms | 92 ms | 739 MB      |

The same direction showed on an earlier boot on a 4-vCPU machine (1,485 against
about 1,410 us). The master used 11 CPU-seconds in a run where the worker used
about 130, which accounts for most of the difference in CPU; the rest, and the
cause of the master's work (connection hand-off under `node:cluster`'s
round-robin scheduling, heartbeats, stats), has not been separated.

## Acceptance criteria

- The master's CPU during a steady 4,000-user run is profiled and its top
  costs recorded.
- If the cost is `node:cluster`'s round-robin hand-off of connections from
  the master, the alternative (workers accepting on a shared socket,
  `SCHED_NONE`, or `SO_REUSEPORT` via `exclusive: false` listeners) is
  measured for CPU per request and for balance across four workers.
- One worker in cluster mode is within 3% of single mode on CPU per request,
  or the remaining cost is explained.
