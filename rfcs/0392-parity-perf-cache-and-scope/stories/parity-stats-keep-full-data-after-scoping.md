---
title: "parity-stats-keep-full-data-after-scoping"
status: done
updated: 2026-12-20
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: null
claim: "2026-12-20T20:36:24Z"
assignee: "parity-stats-keep-full-data-after-scoping"
blocked-by: null
closed-reason: null
---

## Context

trailmap's stats sync reads two things from trails CI. `syncPackageSummaries` (`trailmap/lib/stats-sync/sync.ts:1538`) downloads each push run's `parity-outputs-<sha>` artifact (trails `.github/workflows/ci.yml:2680`) for `package-summary.json`. The job-log sync (`sync.ts:1155`, `:1303`) parses the log of any job named `Rails API/Test Comparison` (`parse-test-compare.ts`, `parse-call-summaries.ts`, `classify-compare-step.ts`), and its query has no `event = 'push'` filter. `missing-compare-data.ts` flags packages whose api or tests tiles read no rows.

This RFC changed what those inputs hold: PR runs scope or skip the comparison (trails#11562, trails#11573), the post-compare gates run as one `post-compare` task instead of separate steps (trails#11554, trails#11560), and ts-api and eslint results come from caches (trails#11560, trails#11554). Nobody has checked that the stats still get every package and step they read.

## Acceptance criteria

- [ ] For a main push run after trails#11579, `parity-outputs-<sha>` holds `package-summary.json` covering every package, and `missingCompareData` reports no package that it did not report before trails#11554.
- [ ] The job-log parsers find every section and step they parsed before trails#11554 in a post-change main run's `Rails API/Test Comparison` log; any renamed or merged step is handled in `classify-compare-step.ts` / `parse-call-summaries.ts`.
- [ ] A scoped or skipped PR comparison run is not read as a full result: either the job-log sync keeps to push runs or full-surface runs, or a scoped run's stats are projected from the latest full main run for the packages it did not compare. The story's PR says which and why.
- [ ] A cache-hit ts-api or eslint run reports the same counts in the log and summary as a cold run on the same tree.
