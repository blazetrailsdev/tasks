---
title: "New engine: test compare, assertions and closure over `test` facts"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-gate-definition-and-ratchet-kinds
  - parity-equivalence-harness-diffs-old-and-new
  - parity-fact-index-ruby-facts
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

`packages/parity/lib/test-compare/` is its own pipeline: `extract-ts-core.ts` (1,699 lines, parses
test sources), `compare.ts` (2,130 lines, prints the per-package line the sync parses at `:1813` and
the AR-closure line at `:1819`), `lint-assertion-mismatches.ts`, `closure-cli.ts`, and an orchestrator
(`orchestrate.ts`). Gate enforcement is limited to `GATE_ENFORCED_PACKAGES` (`compare.ts:101`). The
full job runs it as one background spec (`.github/workflows/ci.yml:2564-2566`) and uploads
`convention-comparison.json` in `parity-outputs-<sha>` (`:2926`), which only-shrink gates on PRs read
through `main-artifact.ts`.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] `test` facts for the TS side are produced by the one extraction (reusing `extract-ts-core.ts`'s visitors by import); the Ruby side comes from `parity-fact-index-ruby-facts`.
- [ ] Gates `test:compare`, `test:assertions` and `test:closure`.
- [ ] Zero diff in `parity-next verify` for the three on the full repo; every per-package value in the contract suite's test rows (matched, total, percent, skipped, files mapped and total, misplaced, the two assertion mismatch counts) is equal.
- [ ] The new path can write a `convention-comparison.json` byte-compatible with the old one, since `main-artifact.ts` consumers read it; verified by diffing the two files.
- [ ] The old modules are unchanged.

## Notes

Likely more than one PR. Ship `test:compare` first and file the remainder as a new story if it does not fit.
