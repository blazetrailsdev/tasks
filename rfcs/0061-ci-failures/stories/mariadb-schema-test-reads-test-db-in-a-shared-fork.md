---
title: "mariadb-schema-test-reads-test-db-in-a-shared-fork"
status: done
updated: 2026-12-14
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11415
claim: "2026-12-14T01:07:34Z"
assignee: "mariadb-schema-test-reads-test-db-in-a-shared-fork"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/test/cases/adapters/abstract-mysql-adapter/schema.test.ts` needed the isolated re-run once on `main` (Active Record MariaDB Tests (2), job 149510761576, 2026-12-10). In about 60 `main` runs up to 2026-12-13 it is the only sighting, and the two runs of trails#11392's head had none.

In the shared fork three tests failed: "schema" with `SELECT command denied to user 'rails' for table test_db.posts`, "primary key" (`null`, expected `"id"`) and "data source exists?" (false). So the file named database `test_db`, which the worker's connection was not on. It is the remainder of `ar-shared-fork-rerun-families-after-handler-seat`; the other families trace to the two leaks trails#11392 fixes, and neither error appears in this job.

## Acceptance criteria

- Name the file or test that leaves `test_db` as the database name, by replaying the job's file order in one fork.
- Restore it in that file's teardown, as the Rails test does.
