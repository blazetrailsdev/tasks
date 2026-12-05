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

- [ ] Find which arm lets `H` run before `C` finishes and cite the solid_queue v1.7.2 `file:line`. Found on trails#11129: none of the three. MariaDB 11.6.2+ defaults `innodb_snapshot_isolation=ON`, so `Semaphore::Proxy#wait`'s `Semaphore.lock.find_by` (`app/models/solid_queue/semaphore.rb:36`) raises error 1020 after the snapshot read of `job` in `BlockedExecution#release` (`app/models/solid_queue/blocked_execution.rb:47-54`), inside `release_one`'s transaction (`:27-28`). The finisher's slot goes back with no blocked job released. The port matches upstream, which tests on `mysql:8.0.31` (`.github/workflows/main.yml:40`) and does not handle 1020.
- [ ] Make the test deterministic on CI's MariaDB without raising timeouts beyond the Rails test's or skipping it. Ruled by the operator on 2026-12-05: turn `innodb_snapshot_isolation` OFF in the MariaDB lanes' provisioning (MySQL 8 locking-read semantics), not a port change.
- [ ] The test passes 20 consecutive local runs against `mariadb:11` (11.8.6, an ad-hoc container: docker-compose.yml has only `mysql:8`) with the variable set OFF by hand.
