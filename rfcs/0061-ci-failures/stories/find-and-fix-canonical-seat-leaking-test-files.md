---
title: "Find the AR test files that leak canonical TopLevel seats and drop the restore hook"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11392
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

trails#11165 added `packages/activerecord/test/support/restore-canonical-seats.ts`, a setupFile (cases split only) that re-seats every canonical model from `test/models/index.ts` onto `TopLevel` in `afterAll`. It masks the leak; the test file that overwrites a canonical seat (`constSet(TopLevel, id, otherKlass)` or a same-named local model class) was never identified.

## Acceptance criteria

- Identify each AR test file that leaves a canonical `TopLevel` seat pointing at a non-canonical class (e.g. log `rbModName` mismatches from the restore hook in a cases-split run).
- Fix those files to restore their own seats (or stop overwriting them).
- Delete `restore-canonical-seats.ts` and its `vitest.config.ts` registration; the cases split stays green.
