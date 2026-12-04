---
title: "Garbage promoted at every scavenge stalls the event loop every five seconds"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: framework
packages: ["sqlite3", "rackup", "examples"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11121
claim: "2026-12-04T21:44:03Z"
assignee: "conduit-sqlite-page-cache-size-measured"
blocked-by: null
closed-reason: null
---

## Context

Measured on 2026-12-02 on a c7i.4xlarge: the twelve-dollar-server example at trails `804d3060dc` in single mode on one physical core with 2 GB, k6 on four other cores running the challenge's `bench/load.js` (each user waits 3-15 s between requests), against the Rails submission under Puma on the same core. The server ran with a 75 s keep-alive, so no connections were being
opened during the measurement.

trails' p99 at 4,000 users is about 95 ms against Rails' 24 ms, at the same
CPU per request. Per-second sampling inside the server shows where it comes
from: a request, once read, finishes in about 1 ms and never overlaps another,
but every 5.4 s the event loop is held for 100-140 ms, and each of those
seconds contains a major collection.

`--trace-gc` for the same load:

    Scavenge 145.7 -> 103.4 MB, 11.58 ms   allocation failure
    Scavenge 150.6 -> 108.5 MB, 12.05 ms
    Scavenge 155.6 -> 113.2 MB, 11.34 ms
    Incremental Mark-Compact 150.6 (265.1) -> 87.9 MB, 23.99 ms
      (+ 3.3 ms in 46 steps, walltime since start of marking 119 ms)

- Each scavenge (about 2.2 a second, with
  `--max-semi-space-size=64`) leaves the heap about 5 MB higher than the
  last: roughly 10% of what was allocated survives it.
- That makes each scavenge take 11-12 ms, about 25 ms of every second.
- The old generation climbs from 88 MB to 150 MB in about 5.4 s; the
  mark-compact that follows returns it to 88 MB, so everything promoted was
  garbage.
- A heap snapshot taken mid-run (which collects first) is 114 MB and holds no
  per-request objects: 4,000 sockets at about 1 KB each and the application's
  own code and strings.

What the survivors are is not identified. A sampling profile stopped after
two forced scavenges showed only live objects, because `stopSampling`
collects before reporting. The leading suspect is the native statement
wrapper: every query prepares a fresh better-sqlite3 statement
(`packages/sqlite3/lib/engine/better-sqlite3.ts` `prepareStatement`), a
wrapped native object's weak handle keeps it and what it references alive
through the scavenge in which it dies, and the per-query prepare is already
9.5% of CPU. Other candidates: buffers on the response path, and timers
re-armed per request.

The raw runs are `gc-new-w0-v4000` (trace in `journal.txt`),
`ka-new-w0-v4000-ka75` (per-second samples) and `snap-new-w0-v4000-ka75`.

## Acceptance criteria

- The objects promoted on the request path are identified by allocation site,
  with the method recorded (for example `--trace-gc-object-stats`, a heap
  snapshot diff taken without a preceding collection, or disabling one
  suspect at a time and reading the per-scavenge growth from `--trace-gc`).
- The suspect statement wrapper is tested directly: the same load with
  statements reused across queries, and the per-scavenge growth before and
  after.
- Per-scavenge growth at 4,000 users is under 1 MB, or each remaining
  contributor has a follow-up story.
- p99 at 4,000 users on one core is re-measured against Rails on the same
  boot and reported.
