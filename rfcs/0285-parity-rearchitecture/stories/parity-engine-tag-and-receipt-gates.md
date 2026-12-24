---
title: "New engine: the tag and receipt gates (reasons, detached, receipts, inlined, naming-shape)"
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

Five gates read JSDoc tags and receipts: `lint-missing-rails-call-reasons.ts` (unscoped,
`scripts/ci/scoped-comparison.sh:49`), `lint-detached-jsdoc-tags.ts` (parses sources itself),
`receipt-audit.ts` (`:239-240`; CI gates `activerecord` and `activemodel` only,
`.github/workflows/ci.yml:2631-2632`), `lint-inlined-from.ts` (`:468-470`, missing-tag packages at
`:56`, with `--fix`) and `lint-naming-shape.ts` (enrolled at `:33` from `parity.config.ts:46`,
merge-base counted at `:247`). `package-summary` counts the same tags per package
(`packages/parity/lib/package-summary.ts:54-63`).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gates `api:reasons`, `api:detached`, `api:receipts`, `api:inlined` and `api:naming-shape` over `tag`, `receipt` and `member` facts; none parses a source file.
- [ ] `api:inlined`'s `--fix` (rewriting a citation's path and line span) is a runner `fix` action declared by the gate, producing the same edits as `parity:api:inlined:fix` on a fixture.
- [ ] Each gate declares the packages it covers; `api:receipts` declares `activerecord` and `activemodel`.
- [ ] Zero diff in `parity-next verify` for all five on the full repo.
- [ ] The per-package tag counts derivable from the index equal `package-summary`'s `tags` for every package.
- [ ] The old modules are unchanged.
