---
title: "CI: shrink the 24-job Trailties matrix now that isolated tests run in a plain-node child"
status: closed
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "this has been done"
---

## Context

trails#11386 runs each isolated trailties test in a plain-node child on built
`dist`, where CI used to start a Vitest child. It left the `trailties-tests`
matrix in `.github/workflows/ci.yml` unchanged at 24 jobs: hash shards 1 to 6,
plus 18 file entries (`configuration` 3, `dbs` 3, `multi-dbs` 3, `rake` 2,
`test` 2, `test-runner` 4, and `routing-mailers-frameworks`).

Sum of job wall times, setup and build included, all jobs green:

| Group                      | main af4ed28662, run 49044477383 | trails#11386, run 49046204894 | trails#11386, run 49046195548 |
| -------------------------- | -------------------------------- | ----------------------------- | ----------------------------- |
| shards 1 to 6              | 2344s                            | 1516s                         | 1421s                         |
| configuration              | 983s                             | 713s                          | 665s                          |
| dbs                        | 1014s                            | 509s                          | 543s                          |
| multi-dbs                  | 943s                             | 442s                          | 489s                          |
| rake                       | 670s                             | 375s                          | 409s                          |
| routing-mailers-frameworks | 428s                             | 143s                          | 156s                          |
| test                       | 859s                             | 538s                          | 575s                          |
| test-runner                | 1538s                            | 1147s                         | 1099s                         |
| total                      | 8779s                            | 5383s                         | 5357s                         |

The `main` column is a single run. Jobs now average about 225s, and each one
repeats checkout, install and build. About 10 jobs was the estimate in
trails#11386; it has not been tried.

Slices come from `scripts/ci/vitest-slice.mjs`, and the six hash shards use
`VITEST_SHARD_DURATIONS: trailties`, whose recorded durations predate the
plain-node child. `trailties-tests-shards-balance-by-duration` is an older
story about balancing the shards when there were three of them.

## Acceptance criteria

- The `trailties` shard durations are refreshed from a run after trails#11386.
- The `trailties-tests` matrix is cut to the fewest jobs whose median stays
  under about 7 minutes on `main`, and no test file stops being run.
- `TRAILTIES_EXCLUDE`, `TRAILTIES_SHARD_TOTAL` and the matrix entries agree, and
  `scripts/ci-suite-coverage.test.ts` is green.
- The PR body has a per-job before and after table from CI.
