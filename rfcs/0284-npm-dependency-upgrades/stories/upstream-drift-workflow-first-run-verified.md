---
title: "Verify the upstream drift workflow's first runs on GitHub"
status: blocked
updated: 2026-12-23
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11775
claim: "2026-12-23T22:14:33Z"
assignee: "one-owner-table-for-generated-dependency-ranges"
blocked-by: "Waits for trails#11773 to merge and for a green Upstream drift run after it. Run 51450936046 was red (all five dry runs failed on the bug #11773 fixes); run 51454993581 was green but started no dry run."
closed-reason: null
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
