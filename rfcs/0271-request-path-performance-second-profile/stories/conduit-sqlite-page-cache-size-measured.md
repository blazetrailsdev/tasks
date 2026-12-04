---
title: "conduit's 64 MiB SQLite page cache per connection is unmeasured"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11121
claim: "2026-12-04T21:44:03Z"
assignee: "conduit-sqlite-page-cache-size-measured"
blocked-by: null
closed-reason: null
---

## Context

examples/conduit/config/database.ts sets `cache_size: -65536`, a 64 MiB SQLite page cache per
connection. On the challenge's seed, which is larger than 64 MiB, the cache fills to that cap, a
contributor over 50 MB to a worker's RSS (cluster-worker-memory-is-2-8x-a-puma-worker). On a 40 MB
synthetic seed it is bounded by the database size, and an A/B with `cache_size: -2000` at 3,900
connections was inside run-to-run noise (scripts/bench/conduit/README.md, "Worker memory and the
cluster master"). better-sqlite3 exposes no `sqlite3_db_status(SQLITE_DBSTATUS_CACHE_USED)`, so
the cache's used size was not read directly.

## Acceptance criteria

- On the challenge seed, measure worker RSS and CPU per request at `cache_size` -2000, -16384 and
  -65536 with scripts/bench/conduit/run.sh.
- Set the value the numbers support, or record why 64 MiB stays (the Rails submission's pragma).
