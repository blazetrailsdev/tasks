---
title: "Cutover gate: scoreboard thresholds checked by script, and the operator's written sign-off"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: cutover
packages: [parity]
deps:
  - parity-equivalence-advisory-ci-job-and-scoreboard
  - stats-sync-reads-parity-stats-artifact
  - package-summary-schema-pin-and-coverage-states
  - parity-check-changed-scopes-in-process
  - parity-explain-absorbs-rails-find
  - parity-engine-call-args-gate
  - parity-engine-extra-surface-gate
  - parity-engine-mark-gates-params-blocks-predicates
  - parity-engine-mark-gates-arms-parents-exports-returns
  - parity-engine-tag-and-receipt-gates
  - parity-engine-pins-ledger-and-class-paths
  - parity-engine-own-program-gates
  - parity-engine-merge-base-count-gates
  - parity-engine-test-compare-gates
  - parity-engine-report-commands
  - parity-engine-generated-manifests-and-writers
  - parity-engine-drift-moves-and-skip-stories
  - parity-baseline-wall-time-and-memory
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

The RFC sets five cutover criteria per gate (§ "Side-by-side build, then cutover"): 20
consecutive zero-diff `main` runs, zero diff on scoped runs for three packages including a shared
one, wall time and peak RSS at or below baseline, the stats migration landed with a 7-day artifact
soak, and operator sign-off. Nothing may be removed before all five hold.

## Acceptance criteria

- [ ] A script reads the advisory job's `verify.json` artifacts and `bench/baseline.json` and prints, per gate, each of the first four criteria as met or not, with the numbers.
- [ ] The script's output for the current `main` is pasted into this story's body by PR, in a `## Cutover record` section, listing each gate as eligible or not.
- [ ] The operator's sign-off is recorded in the same section as a dated line naming the gates approved. An agent does not write that line.
- [ ] Any gate not eligible is named with the criterion it fails and the story that will fix it.

## Definition of done

This story is not done until the operator's sign-off line is in the record. A green script is not a sign-off.

## Notes

If the operator approves a subset, close this story for that subset and file a sibling for the rest with `pnpm tasks new`.
