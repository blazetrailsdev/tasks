---
title: "solid-queue-plugin-fork-supervisor-dies-missing-supervisor"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11391
claim: "2026-12-13T03:00:37Z"
assignee: "repo-checks-runs-tool-own-suites-on-package-only-prs"
blocked-by: null
closed-reason: null
---

## Context

`PluginForkTest > stop puma when solid queue's supervisor dies` (`packages/solid-queue/test/integration/puma/plugin-fork.test.ts:18`) failed intermittently in local runs: 3 of ~25, under load avg ~40. It fails with `TypeError: Cannot read properties of undefined (reading 'pid')`, because `findProcessesRegisteredAs("Supervisor(fork)")` returns nothing even though `waitForRegisteredProcesses(5)` has passed. Rails: `vendor/solid_queue/v1.7.2/test/integration/puma/plugin_fork_test.rb:9-10`. The likely cause is processes left over from the previous test's teardown, or the supervisor registering after its children.

## Acceptance criteria

- Root-cause why the supervisor row is missing once 5 processes are registered, and fix it in the port.
- The test passes on 20 consecutive local runs.
