---
title: "The CI steps and log fixtures are tested against the parsers trailmap runs"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: stats
packages: [parity, scripts]
deps:
  - stats-sync-parsers-in-their-own-modules
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11864
claim: "2026-12-25T20:44:41Z"
assignee: "artifact-staleness-trips-on-a-directory-mtime"
blocked-by: null
closed-reason: null
---

## Context

The live stats sync is trailmap's `StatsSyncJob`, which runs trailmap's `lib/stats-sync/`. The
contract suite in trails (`packages/parity/test/sync-stats/contract.test.ts`) tests trails' own copy,
`packages/parity/lib/sync-stats/`, which nothing runs any more. The copies have drifted:
`classify-compare-step.ts` differs today, while `parse-test-compare.ts` and `parse-call-summaries.ts`
are still equal. So a change to a CI step can pass trails' tests and still empty a stats table.

No other story in this RFC may change the full comparison job before this one lands. It follows
`stats-sync-parsers-in-their-own-modules`, which gives trailmap's parsers files that can be compared.

## Acceptance criteria

- [ ] The step reader, the step classifier and the three parsers the contract suite imports are byte-equal to trailmap's at a commit recorded beside them. A test fails when a file no longer matches its recorded hash.
- [ ] The weekly `upstream-drift` workflow, or an equivalent scheduled check, reports when trailmap's `main` has moved past the recorded commit for one of those files. No PR check reaches the network.
- [ ] A test reads the steps of the job `rails-comparison` from `.github/workflows/ci.yml` and asserts that trailmap's classifier finds exactly the steps `api_compare`, `api_compare_privates`, `api_calls` and `test_compare`, each once, and classifies no other step.
- [ ] A test asserts what the parsers need besides the classifier: the job's exact name `Rails API/Test Comparison`, the artifact name `parity-outputs-<sha>`, the path `packages/parity/lib/output/package-summary.json`, and the text `compare.ts --privates` in a step's command.
- [ ] A test joins the full job's steps into one `parity comparison` step and asserts that the result is rejected, so that the failure this RFC's README describes is reproduced and not only described.

## Notes

`trails-sync-stats-copy-is-dormant` deletes the rest of the copy later. Leave the writer half alone here.
