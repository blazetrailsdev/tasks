---
title: "New engine: body pins, the bump ledger and class paths"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-compare-gate
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

`lint-body-pins.ts` and `body-pins.ts` hold a hash per ported Ruby body
(`output/body-hashes.json`); `lint-bump-ledger.ts` and `bump-ledger.ts` hold the per-source ledger and
print `bump-ledger rows: <source> <package>:<kind>=<n> …` (`bump-ledger.ts:506-513`), which the sync
parses (`packages/parity/lib/sync-stats/parse-bump-history.ts:30`); `class-paths.ts` (`:559-560`,
`:1315`, `:1341`, seated packages at `:61`) checks the generated constant tables. CI:
`.github/workflows/ci.yml:2595`, `:2601`, `:2730`.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gates `api:pins`, `api:pins:ledger` and `class-paths:check` over `member` facts carrying a body hash and `class` facts.
- [ ] The ledger gate's per-source, per-package, per-kind counts are structured output and equal the old `bump-ledger rows:` cells for the same tree (compared through the contract suite's values).
- [ ] The pin-writing commands (`body-pins.ts --pin <ruby-file>`, `--pin-all`) and the class-path generator stay on the old path in this story; only the checks are ported.
- [ ] Zero diff in `parity-next verify` for the three gates on the full repo.
- [ ] The old modules, pins and ledgers are unchanged.
