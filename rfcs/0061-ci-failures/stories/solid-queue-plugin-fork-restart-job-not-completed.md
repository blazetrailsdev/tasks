---
title: "solid-queue-plugin-fork-restart-job-not-completed"
status: in-progress
updated: 2026-12-08
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11271
claim: "2026-12-08T16:59:38Z"
assignee: "playground-smoke-boot-current-fiber-not-owner"
blocked-by: null
closed-reason: null
---

## Context

`PluginForkTest > stop the queue on puma's restart` (`packages/solid-queue/test/support/plugin-testing.ts:73-87`, the port of `vendor/solid_queue/v1.7.2/test/integration/puma/plugin_testing.rb:48`) failed in the Active Record PostgreSQL Tests (2) lane on trails#10977, a PR that does not touch solid-queue (<https://github.com/blazetrailsdev/trails/actions/runs/46741171207/job/142978873120>).

The test failed after 9691ms with `AssertionError: expected +0 to deeply equal 1` at the `JobResult.where({ queue_name: "background", status: "completed", value: "puma_plugin" }).count()` assertion (`:80-86`). After `SIGUSR2`, both `waitForRegisteredProcesses` waits passed (0, then 4). The job enqueued afterwards then did not complete within `waitForJobsToFinishFor(2)`. Likely cause: the restarted worker is registered before it starts polling, or the 2-second wait is too short on a loaded runner.

## Acceptance criteria

- [ ] Root-cause why the post-restart job is not completed within the wait, and whether the restarted supervisor's workers are polling when `waitForRegisteredProcesses(4)` returns.
- [ ] Fix the cause (process readiness, or a wait that matches Rails' `wait_for_jobs_to_finish_for(2.seconds)` semantics), not by widening the timeout alone.
- [ ] The test passes repeatedly in the PostgreSQL lane.
