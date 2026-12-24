---
title: "New engine: the gates that build their own program (ruby-compat calls, native, native-forms, deps)"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-fact-index-ts-facts-from-one-program
  - parity-gate-definition-and-ratchet-kinds
  - parity-equivalence-harness-diffs-old-and-new
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Four modules call `ts.createProgram` outside the extractor:
`packages/parity/lib/api-compare/lint-calls.ts:84` (behind `lint-ruby-compat-calls.ts`, enrolled at
`:85` from `parity.config.ts:45`), `lint-deps.ts:310` (`parity:api:deps`, a three-step chain,
`packages/parity/lib/commands.ts:140-144`), `packages/parity/lib/ruby-compat-native.ts:85` and
`ruby-compat-native-forms.ts:67`. Each pays a full program build per run.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gates `api:calls:ruby-compat`, `api:deps`, `ruby-compat:native` and `ruby-compat:native-forms` read the resolved-callee, dependency-edge and native-form facts `parity-fact-index-ts-facts-from-one-program` emits. None builds a program.
- [ ] Zero diff in `parity-next verify` for all four on the full repo.
- [ ] The scoreboard shows each one's new wall time below its baseline; the PR body quotes the four pairs.
- [ ] The old modules and baselines are unchanged.
