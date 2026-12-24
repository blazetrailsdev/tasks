---
title: "Equivalence harness: old-gate adapters for every remaining gate, and findings for the stats gates"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: harness
packages: [parity]
deps:
  - parity-equivalence-harness-diffs-old-and-new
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

trails#11333 added the equivalence harness (`packages/parity/lib/engine/verify/`). It has old-gate adapters (`adapters.ts`, `OLD_GATES`) for the stats-bearing runs (`parity:api`, `parity:api --privates`, `parity:api --calls`, `parity:test`) and for the two signature mark gates (`parity:api:params`, `parity:api:blocks`). Every other gate in `packages/parity/lib/commands.ts` has no adapter yet, so `verify` reports it as `not-ported`. The `parity:api` and `parity:test` adapters also compare stats only: they return no findings.

## Acceptance criteria

- [ ] Each remaining gate (`parity:api:calls`, `:calls:args`, `:calls:ruby-compat`, `:extra:gate`, `:predicates`, `:arms:throws`, `:parents`, `:pins`, `:pins:ledger`, `:inlined`, `:exports`, `:returns`, `:sends`, `:naming-shape`, `parity:test:assertions`, `parity:promises`, `parity:import-cycles`, `parity:class-paths:check`) has an `OLD_GATES` adapter that turns its output file or printed rows into findings whose ids keep every field that tells two rows apart, and turns its baseline/mark output into stale/over/converged verdicts.
- [ ] `parity:api` and `parity:test` adapters emit findings from `api-comparison.json` / the test-compare output.
- [ ] Each adapter is tested against real output from its gate.
