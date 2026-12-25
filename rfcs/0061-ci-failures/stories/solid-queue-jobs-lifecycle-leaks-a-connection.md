---
title: "JobsLifecycleTest leaks a connection intermittently"
status: in-progress
updated: 2026-12-25
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11847
claim: "2026-12-25T10:14:41Z"
assignee: "base-bundle-budget-measures-static-closure"
blocked-by: null
closed-reason: null
---

## Context

`JobsLifecycleTest > enqueue and run jobs` (`packages/solid-queue/test/integration/jobs-lifecycle.test.ts:80`, Rails `vendor/solid_queue/v1.7.2/test/integration/jobs_lifecycle_test.rb:23`) fails intermittently on the `Active Record SQLite Tests (2)` lane:

`RuntimeError: Found 1 leaked connection after JobsLifecycleTest#test_enqueue_and_run_jobs`, raised by `checkConnectionLeaks` (`packages/activerecord/test/cases/test-case.ts:157`, Rails `activerecord/test/cases/test_case.rb:41`).

Seen twice on 2026-12-24/25, both on PRs that touch no solid-queue or activerecord code:

- trails#11821, run 51676220289. The owner was a dead pool thread (`packages/ruby-compat/lib/thread-pool-executor.ts:216`).
- trails#11834, run 51699828427, job 159818805028.

Both passed on a re-run, so nothing has fixed it. The cause is not known: a job thread ends while its connection is still checked out. Start with who should release it, the executor wrap around the job or the pool's shutdown.

## Acceptance criteria

- [ ] The path that leaves the connection checked out is identified and stated in the PR.
- [ ] The code releases it where solid_queue / Active Record does. `checkConnectionLeaks` is not weakened, and the test is not skipped or retried.
- [ ] A test that fails before the fix covers the ordering.
