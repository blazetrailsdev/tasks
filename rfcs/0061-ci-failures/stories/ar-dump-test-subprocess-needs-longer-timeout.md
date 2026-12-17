---
title: "ar-dump-test-subprocess-needs-longer-timeout"
status: in-progress
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11535
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

`Repo Checks` failed on trails#11518 (<https://github.com/blazetrailsdev/trails/actions/runs/49954668148/job/153975046084>) with `Test timed out in 5000ms` in `packages/parity/test/pipeline/query/node/ar_dump.test.ts:131`, "extracts datetime binds for ar-65 (typed where-hash predicate)". The PR does not touch that code, and the job passed on its previous run.

Each test in the file starts a `tsx` subprocess with `spawnSync` (lines 50, 98, 113, 150). In the failing run the passing ones took 2.3s to 3.2s and this one took 5.3s, so vitest's default 5s timeout leaves little room on a loaded runner.

## Acceptance criteria

- [ ] The tests in `ar_dump.test.ts` that start a subprocess have a timeout that fits a loaded CI runner.
- [ ] Other test files under `packages/parity/test/pipeline/` that start a `tsx` subprocess on the default timeout are checked, and given the same timeout where needed.
