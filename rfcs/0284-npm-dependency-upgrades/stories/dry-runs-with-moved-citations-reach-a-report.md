---
title: "Confirm the devise_invitable and pagy dry runs complete after the citation fix"
status: in-progress
updated: 2026-12-29
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12012
claim: "2026-12-29T10:15:34Z"
assignee: "bump-dry-run-refusal-check-is-tested"
blocked-by: null
closed-reason: null
---

## Context

`Dry run devise_invitable v3.1.1` and `Dry run pagy 43.8.17` failed in the Upstream drift run [52316950747](https://github.com/blazetrailsdev/trails/actions/runs/52316950747), the run `upstream-drift-dry-run-jobs-first-run-verified` waits for. trails#11981 fixed the cause found in the logs: the `@inlinedFrom` citation fix refused the active pass's `inlined-from-pairs.json` (`packages/parity/lib/api-compare/gate-regen.ts:125`), so the tags stayed stale and `body-hashes.json` was never written.

trails#11981 merged with a gate-level test only. No full dry run of either source has completed with the fix: a local `devise_invitable` run was still in its active pass at merge. Everything `packages/parity/lib/bump-dry-run/dry-run.ts` does after the candidate steps is therefore unproven for a source whose citations move.

Rerunning the failed jobs tests the old commit. `LIMIT` in `scripts/deps/dry-runs.ts` allows five dry runs a week, and that week's were spent, so the workflow could not be dispatched again before the next Monday.

## Acceptance criteria

- `pnpm parity:bump:dry-run --source devise_invitable --ref v3.1.1` and `--source pagy --ref 43.8.17` each exit 0 and write a report, locally or in the Upstream drift workflow, on a commit that contains trails#11981.
- The run's report says the citation fix re-cited at least one file for each source.
- Any further failure is fixed at its cause, with no skip, suppression or baseline row added.
