---
title: "Equivalence harness: run old and new on one tree and diff findings, verdicts, exit codes and stats"
status: done
updated: 2026-12-10
rfc: "0285-parity-rearchitecture"
cluster: harness
packages: [parity]
deps:
  - parity-stats-contract-fixtures-and-summary-shape
  - parity-fact-index-schema-and-query-api
deps-rfc: []
est-loc: 600
priority: 0
pr: trails#11333
claim: "2026-12-10T16:47:54Z"
assignee: "parity-equivalence-harness-diffs-old-and-new"
blocked-by: null
closed-reason: null
---

## Context

The new engine is built beside the old one and may replace a gate only after it is shown equal
(RFC § "Side-by-side build, then cutover"). The old gates expose their results in different ways: an
exit code, printed text, and in some cases an output file (`api-comparison.json`,
`param-name-mismatches.json`, `arity-mismatches.json` and the others under
`packages/parity/lib/api-compare/output/`).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] `parity-next verify [gate…] [--package <pkg>]` runs the old gate through its existing entry point (the module's `main(argv)` named in `packages/parity/lib/commands.ts`) and the new gate on the same tree.
- [ ] Per gate it diffs: the finding set normalised to the stable finding id; the mark and baseline verdicts (stale, over, converged); and the exit code.
- [ ] For the stats-bearing gates it diffs the values the contract suite extracts from the old path's printed output against the new path's structured numbers, using the contract suite's `ContractValues` type.
- [ ] Each old gate gets a small adapter that turns its output into normalised findings; an adapter reads the old gate's output and never changes the old gate.
- [ ] The result is machine-readable (`verify.json`: gate, diff count, the differing ids, old and new wall time and peak RSS) and human-readable.
- [ ] A gate with no new implementation is reported as `not-ported`, not as a pass.
- [ ] The harness is tested with a stub old gate and a stub new gate that disagree in each of the four ways.

## Definition of done

A harness that compares exit codes only does not close this story.
