---
title: "ar-shared-fork-rerun-families-after-handler-seat"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

Re-collected `AR non-isolated re-run` annotations from `main` runs 47606234923, 47605169207, 47603994963, 47601582257, 47594556722 (2026-12-06). The families in `ar-shared-fork-remaining-rerun-families` (counter-cache, `unsubscribeAll`, PG `UnableToSend`) no longer appear. Its PR fixed establish-connection (swapped `defaultConnectionHandler` while the IsolatedExecutionState seat pinned the old handler, `packages/activerecord/lib/core.ts:754`), hash-config's leftover `trails_*` adapter registrations (resolver "url invalid adapter"), and association-scope-cache's warm `club` scope cache. Remaining:

- `reaper.test.ts` "connection pool starts reaper" / "reaper works after pool discard" / "pool has reaper": 5s timeouts in a shared fork only.
- PostgreSQL: `migration/index.test.ts` (every IndexTest), `adapters/postgresql/active-schema.test.ts`, `test-fixtures/with-transactional-fixtures.trails.test.ts`: `index "index_people_on_last_name" does not exist` — an earlier file drops or leaves the index state on `people`.
- `canonical-model-seats.trails.test.ts`: `AdminUser` is unseated on `TopLevel` (an earlier file seats a different class or deletes the seat).
- Single sightings: `encryption/extended-deterministic-queries.trails.test.ts`, `test-databases.test.ts`, `primary-class.test.ts`, `ar-config.trails.test.ts`, `adapters/abstract-mysql-adapter/schema.test.ts`.

## Acceptance criteria

- For each family, find the file that leaves the state behind and restore it in that file's teardown, as the Rails test does.
- The named files no longer appear in `AR non-isolated re-run` annotations on `main`.
