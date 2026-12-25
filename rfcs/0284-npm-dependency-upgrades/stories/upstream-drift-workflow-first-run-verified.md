---
title: "Verify the upstream drift workflow's first runs on GitHub"
status: closed
updated: 2026-12-25
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Verified on GitHub. Run 51454993581 is green (earlier, report, summary, issue); run 51450936046 opened issue #11774 as github-actions and 51454993581 updated it, with no second issue. The issue body is the report: Unreachable is None, and it has no could-not-be-read or missing-lock line. Run 51450936046 was red only in its five dry-run jobs (fixed by trails#11773), which upstream-drift-dry-run-jobs-first-run-verified covers."
---

## Context

`.github/workflows/upstream-drift.yml` merged in trails#11719 without ever running on GitHub: a new workflow's
`schedule` and `workflow_dispatch` only work from the default branch. `pnpm deps:drift` was run locally, but the
`report` job's install and build (`:23-32`) and the `issue` job's create and update paths (`:48-55`) were not.
The first scheduled run is Monday 2026-12-28 at 05:23 UTC (`:5`).

## Acceptance criteria

- [ ] A first run is green, and opens one "Upstream drift" issue whose body is the report
- [ ] A second run updates that issue and opens no other
- [ ] The report has no "could not be read", unreachable source or missing-lock line caused by the runner; any it has is fixed
