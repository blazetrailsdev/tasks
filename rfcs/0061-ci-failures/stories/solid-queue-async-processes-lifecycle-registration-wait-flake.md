---
title: "solid-queue async processes lifecycle setup races worker registration"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

`packages/solid-queue/test/integration/async-processes-lifecycle.test.ts` "quit supervisor while there are jobs in-flight" failed in its `beforeEach` on Active Record PostgreSQL Tests (1), run 52342356448 attempt 1 (2026-12-28, trails#11986, a diff that touches no solid-queue code): `expected [ 'background' ] to deeply equal [ 'background', 'default' ]` at `assertRegisteredWorkersFor` (line 90, called from line 139).

The setup calls `waitForRegisteredProcesses(3, { timeout: 3 })`, a deadline loop that does not raise, so when the second worker has not registered in 3s the assertion reads a partial list. This is the failure trails#10516 fixed in the forked twin by waiting 10s for trails' fresh-process fork boot (`forked-processes-lifecycle.test.ts:144`). The async file did not get the change. solid_queue waits 3s in both (`vendor/solid_queue/v1.7.2/test/integration/async_processes_lifecycle_test.rb:11`, `forked_processes_lifecycle_test.rb:11`), where `fork` does not boot a new process.

## Acceptance criteria

- The setup of `async-processes-lifecycle.test.ts` waits as long as the forked twin does.
- Any other 3s wait for a freshly forked supervisor in that file is checked for the same race.
- Test names are unchanged.
