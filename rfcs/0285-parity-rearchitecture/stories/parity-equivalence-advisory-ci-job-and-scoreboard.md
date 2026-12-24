---
title: "Advisory CI job runs the equivalence harness and publishes a per-gate scoreboard"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: harness
packages: [parity, scripts]
deps:
  - parity-equivalence-harness-diffs-old-and-new
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Cutover needs a record of consecutive zero-diff runs per gate (RFC cutover criterion 1). The full
comparison job is `rails-comparison` (`.github/workflows/ci.yml:2470-2947`); the stats sync selects it
by exact name (`packages/parity/lib/sync-stats/sync.ts:2154`, `:2303`).

## Acceptance criteria

- [ ] A new job, named `Parity equivalence (advisory)`, runs `parity-next verify` on every push to `main` and on PRs that touch `packages/parity/**`. It is `continue-on-error: true` and is not added to the required-checks aggregation (`ci.yml:3239-3240` lists the comparison jobs there).
- [ ] Its name does not start with `Rails API/Test Comparison`, and no step command in it contains a string `classifyCompareStep` matches (`classify-compare-step.ts:15-30`); `stats-contract-scoped-run-cannot-touch-full-series`'s predicate test already rejects the name.
- [ ] It uploads `verify.json` as an artifact and writes the scoreboard to the job summary: gate, status (`not-ported`, `diff`, `equal`), diff count, old and new wall time, old and new peak RSS.
- [ ] A script computes, from the last N `main` runs' artifacts, each gate's count of consecutive zero-diff runs; the cutover story reads it.
- [ ] The job is registered wherever a new CI job must be (`scripts/ci-suite-coverage.test.ts`).

## Notes

ci.yml's `changes` job `run:` script is near the Actions size limit; add path filters without growing it, or reuse an existing output.
