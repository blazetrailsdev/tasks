---
title: "rackup cluster: the launcher and master hold 450 MB while serving nothing"
status: in-progress
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: cluster-mode
packages: ["rackup", "trailties"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11031
claim: "2026-12-03T00:41:41Z"
assignee: "cluster-launcher-and-master-hold-450-mb-serving-nothing"
blocked-by: null
closed-reason: null
---

## Context

Measured on 2026-12-02 on a c7i.4xlarge (8 physical cores): the twelve-dollar-server example at trails `804d3060dc`, each worker pinned to its own physical core with 2 GB per worker, k6 on four other cores, 90 s holds of the challenge's `bench/load.js`, against the Rails submission under Puma with the same worker count.

With four workers serving 16,000 users, the process table of the service was:

| Process                                         | RSS        |
| ----------------------------------------------- | ---------- |
| `trails server` launcher (parent of the master) | 260 MB     |
| cluster master                                  | 190-245 MB |
| each of four workers                            | 563-654 MB |

The launcher and the master serve no requests (0 and 11-19 CPU-seconds over a
run in which each worker used 77-131), yet together hold about 450 MB, more
than a whole Puma worker of the Rails submission (about 240 MB each; four
Puma workers peaked at 951 MB in total). Peak memory for the service was
2,623 MB against Rails' 951 MB.

The launcher is the `node_modules/.bin/trails server` process that
`examples/twelve-dollar-server/start.sh` execs; the master is the process
`Cluster#run` (`packages/rackup/lib/cluster.ts`) runs in. Neither has been
profiled: what they load, and whether the launcher needs to outlive the
hand-off, is the first thing to establish.

## Acceptance criteria

- A heap and RSS breakdown of the launcher and the master is recorded in the
  story or PR: what is loaded, and what of it the process needs after the
  workers are up.
- The launcher either execs into the master (one process, as `puma` is) or
  is shown to be required, with its steady-state RSS stated.
- The master does not load the application unless a preload option asks for
  it, or the reason it must is recorded.
- A four-worker run of the twelve-dollar-server example is re-measured and the
  non-worker RSS reported before and after.
