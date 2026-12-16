---
title: "solid-queue-bin-jobs-sqlite-database-locked"
status: closed
updated: 2026-12-16
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: the bin/jobs child did not fail (its exitCode assertion passed in run 49889953510); the queues.ts probe exited non-zero on SQLITE_BUSY_RECOVERY and the poll loop took its error text as the answer. Fixed in trails#11510 by polling past a failed probe."
---

## Context

`SolidQueue::InstallGeneratorTest > bin/jobs loads job classes after the boot and forwards its arguments`
(`packages/solid-queue/test/generators/solid-queue/install/install-generator.trails.test.ts`) failed on
`Active Record SQLite Tests (1)` in run 49889953510 (job 153748546715, PR trails#11510, whose diff does not touch
solid-queue). The spawned `bin/jobs` child exited with `SqliteError: database is locked` instead of printing
`forwarded` (the test took 11363ms). The child process opens the same SQLite file as a concurrent writer, and it
has no busy timeout, or a shorter one than the contention lasts.

## Acceptance criteria

- Identify which connection holds the lock while the child boots: the parent test, a sibling worker, or the
  template clone.
- Fix it so the child cannot hit `database is locked`: its own database, or the same `timeout` (busy handler)
  the arunit config uses. No skip and no retry.
- The test passes repeatedly on the SQLite lane.
