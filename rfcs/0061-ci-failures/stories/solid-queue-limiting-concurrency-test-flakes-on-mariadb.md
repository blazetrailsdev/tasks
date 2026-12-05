---
title: "solid-queue-limiting-concurrency-test-flakes-on-mariadb"
status: in-progress
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11129
claim: "2026-12-05T01:11:38Z"
assignee: "solid-queue-limiting-concurrency-test-flakes-on-mariadb"
blocked-by: null
closed-reason: null
---

## Context

`packages/solid-queue/test/integration/concurrency-controls.test.ts:155`, "run several jobs over the same record limiting concurrency" (Rails: `vendor/solid_queue/v1.7.2/test/integration/concurrency_controls_test.rb:72`), failed on the MariaDB lane of trails#11096. That PR changes nothing in solid-queue or activerecord.

- Run: <https://github.com/blazetrailsdev/trails/actions/runs/47382930142/job/145215941710> (Active Record MariaDB Tests (1), 2026-12-04)
- `AssertionError: expected 'sCcCsHcH' to deeply equal 'sCcC'`

Only `C` should be stored, but the job `H` ran and wrote too. The test enqueues A, B and C (C pauses 4s), then waits up to 2s for 3 claimed executions, then expects D..H to enqueue as 5 blocked executions. Here `H` was not blocked, or was released by the semaphore before C finished and then overwrote the stored result. The likely causes are a semaphore expiry or a concurrency-maintenance release racing C's 4s pause on a slow MariaDB runner. It could also be the `waitFor({ timeout: 2 })` admitting D..H before the semaphore is held.

## Acceptance criteria

- [ ] Find which arm lets `H` run before `C` finishes: semaphore expiry (`concurrency_duration`), `ConcurrencyMaintenance` unblocking, or claim timing. Cite the solid_queue v1.7.2 `file:line` it diverges from.
- [ ] Fix the port so the test is deterministic on MariaDB. Do not raise timeouts beyond what the Rails test uses, and do not skip the test.
- [ ] The test passes 20 consecutive local runs against the MariaDB compose stack.
