---
title: "solid-queue: blocked job outlives C in limiting-concurrency test on a loaded runner"
status: blocked
updated: 2026-12-01
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-01T17:52:41Z"
assignee: "ar-shared-fork-leaked-transaction-writers"
blocked-by: "Not reproducible: 0/15 MySQL runs under CPU contention; instrumented D-H unblock chain drains in ~300ms via ClaimedExecution#finalize -> unblock_next_blocked_job, which mirrors claimed_execution.rb/blocked_execution.rb. Failure implies a lost release; waiting on a recurrence with logs (CI logs for run 46319714285 expired)."
closed-reason: null
---

## Context

`packages/solid-queue/test/integration/concurrency-controls.test.ts:155-183` ("run several jobs over the same record limiting concurrency") failed on main run 46319714285 (MariaDB shard 3, job 141529392105) with `expected 'sCcCsHcH' to deeply equal 'sCcC'`: blocked job H was unblocked and finished after C's 4s pause ended, so its write landed last. The port mirrors `vendor/solid_queue/v1.7.2/test/integration/concurrency_controls_test.rb:72-97` (pauses 1.5s/1.5s/4s, already restored by trails#10857). That still races on a loaded runner: D–H drain through the dispatcher's unblock path slowly enough that one of them outlives C.

## Acceptance criteria

- Find why unblocking D–H after A/B release takes more than ~2.5s on CI (dispatcher concurrency-maintenance interval, semaphore release → `BlockedExecution.release_one`). Compare against `vendor/solid_queue/v1.7.2/app/models/solid_queue/semaphore.rb` and `blocked_execution.rb`.
- Converge whatever trails does slower than Rails (for example releasing on job finish rather than waiting for the maintenance sweep), so the test passes as Rails writes it, with no changed pauses or timeouts.
