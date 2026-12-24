---
title: "New engine: the params, blocks and predicates mark gates"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-compare-gate
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Three only-shrink mark gates with the same shape: `lint-param-names.ts` (`param-name-mark.json`,
gated packages at `param-name-mark.ts:31`), `lint-block-params.ts` (`block-param-mark.json`) and
`lint-predicate-kinds.ts` (`predicate-kind-mark.json`), each with a `:tighten` variant
(`packages/parity/lib/commands.ts:85`, `:97-102`, `:122-123`). CI runs them at
`.github/workflows/ci.yml:2690`, `:2697`, `:2703`. `package-summary` reports params and predicates as
`matched` / `total` (`packages/parity/lib/package-summary.ts:115-116`).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gates `api:params`, `api:blocks` and `api:predicates`, each a `mark` gate over `member` facts, each a pure `check` with no I/O.
- [ ] Zero diff in `parity-next verify` for all three on the full repo and scoped to `activerecord` and `thor`.
- [ ] The `matched` / `total` pairs equal what `package-summary` reports for params and predicates.
- [ ] The old modules and marks are unchanged.
