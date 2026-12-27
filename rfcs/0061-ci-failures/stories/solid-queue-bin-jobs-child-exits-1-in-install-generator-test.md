---
title: "solid-queue bin/jobs child exits 1 in the install generator test"
status: blocked
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps:
  - sqlite3-total-changes-answers-without-a-statement
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-24T13:44:36Z"
assignee: "playground-firefox-smoke-misses-visible-preview-heading"
blocked-by: "Waits for the next failing CI run of this test, whose assertion prints the child's output since trails#11789. Not reproduced in 181 more starts (trails#11800); a boot writes only queue.sqlite3 and log/test.log, so a race over another file is ruled out."
closed-reason: null
---

## Context

`SolidQueue::InstallGeneratorTest > bin/jobs loads job classes after the boot and forwards its arguments` failed on
`Active Record MariaDB Tests (2)` in run 51132305718 (job 157906528620, trails#11715) with `expected 1 to be null` at
`packages/solid-queue/test/generators/solid-queue/install/install-generator.trails.test.ts:154`. The `bin/jobs` child
exited 1. The SQLite and PostgreSQL lanes passed on the same commit, and the child app always uses its own SQLite file.
That diff changes no solid-queue code.

This is not `solid-queue-bin-jobs-sqlite-database-locked`: that story closed as falsified because the child had not
exited in its run. Here it had. The assertion does not print `jobs.output()`, so the log does not say why. A lock between
the supervisor and the `queues.ts` probe on the shared SQLite file is a guess, not a finding.

## Acceptance criteria

- The exit-code assertion prints the child's output when it fails (`expect(exitCode, jobs.output()).toBeNull()`).
- The cause of the exit is identified from a reproduction or the next failing run, and fixed without a skip or a retry.
