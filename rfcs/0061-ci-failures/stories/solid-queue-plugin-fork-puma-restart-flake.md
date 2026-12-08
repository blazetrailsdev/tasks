---
title: 'solid-queue PluginForkTest "stop the queue on puma''s restart" intermittently finds 0 completed jobs'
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

Failed on an unrelated PR (trails#11221, which touches only activesupport cache stores) in
Active Record PostgreSQL Tests shard 3:
<https://github.com/blazetrailsdev/trails/actions/runs/47853249084/job/146747752283>

```text
FAIL packages/solid-queue/test/integration/puma/plugin-fork.test.ts > PluginForkTest > stop the queue on puma's restart
AssertionError: expected +0 to deeply equal 1
 ❯ packages/solid-queue/test/support/plugin-testing.ts:86:7
```

The test took 9.7s. Puma logged "Detected Solid Queue has gone away, stopping Puma..." around it.

trails (`packages/solid-queue/test/support/plugin-testing.ts:73-87`) waits for
`waitForRegisteredProcesses(4, { timeout: 5 })` after SIGUSR2. Rails waits for **5**
(`vendor/solid_queue/*/test/integration/puma/plugin_testing.rb:48-57`:
`wait_for_registered_processes(5, timeout: 5.second)`). Waiting for one fewer process can let the
job be enqueued before the worker has re-registered after the restart, so
`wait_for_jobs_to_finish_for(2)` can expire with nothing completed. Confirm whether trails' fork
mode really registers 4 processes, or whether the count diverged from Rails.

## Acceptance criteria

- Find out why the job is not completed within 2s after the restart (process count vs Rails' 5,
  or restart timing), and fix the cause, not the timeout.
- The test matches Rails' `plugin_testing.rb:48-57` (process count and waits), or each difference
  carries a receipt.
- The test passes repeatedly in the PostgreSQL lane, e.g. 20 consecutive local runs.
