---
title: "Cut the run time of `test-runner.test.ts` and `test.test.ts`"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: lane-size
packages: [trailties]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11423
claim: "2026-12-14T04:26:04Z"
assignee: "parity-changed-covers-units-outside-packages"
blocked-by: null
closed-reason: null
---

## Context

trails#11387 cut the Trailties lane from 24 jobs to 9. Three of the nine exist
only to split two files: `packages/trailties/test/application/test-runner.test.ts`
(about 11 minutes whole) and `test.test.ts` (about 6), per that PR. The lane
used 58–73 job-minutes on six `main` runs since, against 2.4 in early October,
and it was the last to finish in 51 of 119 sampled successful PR runs since
Nov 23.

Both files build an app per test and run `bin/trails test` in a subprocess.
`trailties-shard-3-doubled-after-shard-table-refresh` (trails#11343) has an
earlier breakdown of one such test.

## Acceptance criteria

- [ ] Break down one representative test from each file into app build, process
      boot, database preparation and the test itself, from CI timings.
- [ ] Cut the largest part. The two files together take under 9 minutes on CI.
- [ ] The three `test-runner-*` matrix entries in
      `.github/workflows/ci.yml` (`trailties-tests`) drop to the fewest that keep
      the lane's longest job where it is now or lower.
- [ ] No test is skipped, renamed or moved off its subprocess.
      `scripts/ci-suite-coverage.test.ts` is green.
