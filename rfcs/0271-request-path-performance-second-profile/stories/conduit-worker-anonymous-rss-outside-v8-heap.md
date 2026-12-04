---
title: "A conduit worker holds ~200 MB of anonymous RSS outside the V8 heap, unattributed"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11121
claim: "2026-12-04T21:44:03Z"
assignee: "conduit-sqlite-page-cache-size-measured"
blocked-by: null
closed-reason: null
---

## Context

Measured 2026-12-04 (scripts/bench/conduit/README.md, "Worker memory and the cluster master"):
after a forced full GC a single conduit worker reports `RssAnon` 448-686 MB against a V8
`heapTotal` of 259-326 MB and `external` 11 MB. One SQLite connection is open
(`cache_size: -65536` in examples/conduit/config/database.ts caps its page cache at 64 MiB), and
`RssFile` (mmap'd database, binaries) is ~72 MB. The remaining ~150-350 MB of anonymous memory
(malloc arenas, socket buffers for open connections, heap pages V8 freed but the allocator kept) is
not separated by `process.memoryUsage()`.

## Acceptance criteria

- Attribute the anonymous RSS outside the V8 heap at 4,000 users: `/proc/<pid>/smaps` by mapping,
  glibc `malloc_info`, and the effect of `MALLOC_ARENA_MAX=2` and of the connection count.
- Reduce each part over 50 MB, or record why it stays.
