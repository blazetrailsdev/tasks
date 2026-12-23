---
title: "Verify the upstream drift workflow's Ruby dry-run jobs on GitHub"
status: blocked
updated: 2026-12-23
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Waits for trails#11773 to merge: it fixes the ENOENT that failed every dry run of run 51450936046, which also spent that week's limit of 5. The next runs that can start one are from Monday 2026-12-28."
closed-reason: null
---

## Context

trails#11737 added Ruby bump dry runs to `.github/workflows/upstream-drift.yml`. The new jobs could not run before the merge, because `schedule` and `workflow_dispatch` only work from the default branch. `upstream-drift-workflow-first-run-verified` covers the report and the issue, not these:

- `earlier` (`:15-39`) reads the results of past runs through the artifacts API.
- `dry-run` (`:73-149`) is a matrix from `needs.report.outputs.run`. It has never been executed, locally or in CI. Its 200-minute step limit (`:112`) is a guess.
- `summary` (`:151-183`) labels each result and appends it to the report.

Checked locally only: `pnpm deps:drift --plan` and `pnpm deps:dry-runs` against real tags, and the shell of `earlier` and of the result step. The first scheduled run is Monday 2026-12-28 at 05:23 UTC.

`estimatedLines` in `scripts/deps/dry-runs.ts` decides between "one PR" and "ledger" from fixed weights that no real bump has been compared with.

## Acceptance criteria

- [ ] A run with a newer tag finishes its `dry-run` jobs within the limit, and the "Upstream drift" issue shows each one's label and a link to its artifact.
- [ ] A later run reads the earlier results, does not repeat a finished dry run, and starts at most 5 in one week.
- [ ] A dry run that fails is shown as failed, and the report is still published.
- [ ] The estimate for one finished bump is compared with its PR's changed lines, and the weights are corrected if the label was wrong.
