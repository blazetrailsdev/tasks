---
title: "solid-queue: un-skip 9 non-permanent skipped tests"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: solid-queue-tests
packages:
  - "solid-queue"
deps: []
deps-rfc: []
est-loc: 135
priority: null
pr: trails#11635
claim: "2026-12-20T19:56:12Z"
assignee: "parity-ruby-extractor-c-ext-superclass"
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package solid-queue` on `3d2c9df2a7`).

- `integration/async_processes_lifecycle_test.rb → packages/solid-queue/test/integration/async-processes-lifecycle.test.ts:`
  - L168: kill supervisor while there are jobs in-flight
  - L200: quit supervisor while there are jobs in-flight
- `unit/boot_guards_test.rb → packages/solid-queue/test/boot-guards.test.ts:`
  - L35: a fork guard completed from the forked process doesn
  - L51: a fork guard reads as completed when the forked process exits before finishing its boot
- `integration/lifecycle_hooks_test.rb → packages/solid-queue/test/integration/lifecycle-hooks.test.ts:`
  - L50: run lifecycle hooks
- `integration/continuation_test.rb → packages/solid-queue/test/integration/continuation.test.ts:`
  - L5: continuable job completes
  - L8: continuable job can be interrupted and resumed
- `unit/process_recovery_test.rb → packages/solid-queue/test/process-recovery.test.ts:`
  - L5: alive scheduler whose registration is pruned is torn down and replaced
  - L8: supervisor handles missing process record and fails claimed executions properly

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package solid-queue` shows no non-permanent skips in these files.
