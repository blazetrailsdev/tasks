---
title: "solid-queue-worker-and-jobs-lifecycle-tests-opt-out-of-transactional-tests"
status: draft
updated: 2026-12-25
rfc: "0351-solid-queue"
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
closed-reason: null
---

## Context

Two solid_queue test files set `self.use_transactional_tests = false` and their trails ports do not, so they run under the default `useTransactionalTests = true` on a pinned connection:

- `vendor/solid_queue/v1.7.2/test/integration/jobs_lifecycle_test.rb:6` against `packages/solid-queue/test/integration/jobs-lifecycle.test.ts:44`
- `vendor/solid_queue/v1.7.2/test/unit/worker_test.rb:6` against `packages/solid-queue/test/worker.test.ts`

`solid-queue-tests-opt-out-of-transactional-tests-like-rails` (trails#10113) converged the other files and did not list these two. The pinned connection is part of why the leak in trails#11839 was intermittent: it hid an in-flight maintenance run until the fixtures unpinned.

## Acceptance criteria

- `jobs-lifecycle.test.ts` and `worker.test.ts` declare their Rails `*Test` class with `useTransactionalTests = false`, the way `packages/solid-queue/test/dispatcher.test.ts:48-53` does.
- Both files pass on SQLite, PostgreSQL and MariaDB.
