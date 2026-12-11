---
title: "Re-gate the non-SQL jobs that read activerecord_affected after the dependency-graph widening"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11353
claim: "2026-12-11T15:30:12Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

trails#11330 made `activerecord_affected` mean "some SQL-lane suite is
upstream-affected" (`scripts/ci/sql-lanes.mjs`). Five non-SQL jobs in
`.github/workflows/ci.yml` read that flag without checking `ar_scope`:
`virtualized-dx-type-tests`, `system-tests`, `generated-app-tests`,
`standalone-ar-install` and `sqlite-mem-tests`. They therefore now fire on
changes the old `AR_PKGS_RE` ignored: trailties-, thor-, actioncable-,
actionpack-, actionview-, rack- and html-sanitizer-only PRs. Whether each job
really reads those packages was not checked.

## Acceptance criteria

- For each of the five jobs, decide from what the suite actually loads whether
  it needs the full graph answer, the core-only answer
  (`activerecord_affected && ar_scope == ''`), or its own dependency closure.
- Gate each job on that answer, and record the reason in
  `scripts/ci-suite-coverage.test.ts`'s gate reference.
- Pin it with a `runGate` case: a thor-only change, for example, fires
  exactly the jobs the decision says it should.
