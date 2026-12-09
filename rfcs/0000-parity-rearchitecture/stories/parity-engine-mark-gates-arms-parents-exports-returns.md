---
title: "New engine: arm-throws, ambiguous-parents, unexported and void-returns gates"
status: draft
updated: 2026-12-08
rfc: "0000-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-compare-gate
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Four more per-package gates: `lint-arm-throws.ts` (`arm-throw-mark.json`, gated packages at
`arm-throw-mark.ts:55`, honouring `@inventedArm`), `lint-ambiguous-parents.ts`
(`ambiguous-parent-mark.json`), `lint-unexported.ts` (`unexported-mark.json`, reads `ts-api.json` at
`:246`) and `report-void-returns.ts --gate` (reads three files at `:330`). CI:
`.github/workflows/ci.yml:2658`, `:2705`, `:2711`, `:2744`.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gates `api:arms:throws`, `api:parents`, `api:exports` and `api:returns` over `arm`, `class`, `member` and `tag` facts.
- [ ] Zero diff in `parity-next verify` for all four on the full repo and scoped to two packages.
- [ ] The return-use facts `extract-return-uses.rb` produces are in the index; the gate does not run Ruby.
- [ ] The old modules and marks are unchanged.
