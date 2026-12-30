---
title: "An AR test worker's booted flag can outlive its boot-laid table snapshot"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

One CI run of trails#12000 (run 52449729011, job 162253057950, "Active Record
MariaDB Tests (2)", commit 57f8c363e9) failed 92 test files with 0 tests run:

> ActiveRecordError: resetTestTables ran before recordBootLaidTables

raised at `packages/activerecord/test/support/drop-all-tables.ts:52`, from
`packages/activerecord/test/support/test-setup-dy.ts:45`. One test in the job had a
real failure (`encryption/message-pack-corpus.trails.test.ts`), and the 0-test
failures follow it in the log. Later full runs of the PR did not repeat it.

Likely cause, read from the code and not reproduced: `test-setup-dy.ts` decides
that a worker has booted from `globalThis.__arDyBootDbConfig`, but the snapshot
`_bootLaidTableNames` is module state of `drop-all-tables.ts`. If that module is
evaluated again in the same worker, or a boot sets the flag and stops before
`recordBootLaidTables` (`test-setup-dy.ts:108`), the flag is set, the snapshot is
null, and every later file in the worker fails.

## Acceptance criteria

- The cause is confirmed by a reproduction, or ruled out with what was tried.
- The booted flag and the snapshot cannot disagree: they are set together, or a
  worker with the flag and no snapshot boots again.
- A test in `packages/activerecord/test/cases/support/drop-all-tables.trails.test.ts`
  covers a second evaluation of the module, and fails before the change.
