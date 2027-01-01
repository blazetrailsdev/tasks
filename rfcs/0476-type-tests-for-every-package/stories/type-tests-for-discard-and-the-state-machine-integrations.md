---
title: "discard and the state machine integrations have type tests"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: package-type-tests
packages:
  [
    "discard",
    "state-machines-activemodel",
    "state-machines-activerecord",
    "state-machines-audit-trail",
    "state-machines-diagram",
  ]
deps: ["gem-model-macros-registered-with-trails-tsc"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12167
claim: "2027-01-01T15:26:10Z"
assignee: "trails-tsc-resolves-a-macros-class-through-its-import"
blocked-by: null
closed-reason: null
---

## Context

`discard`, `state-machines-activemodel`, `state-machines-activerecord`, `state-machines-audit-trail` and `state-machines-diagram` are on `parity/type-tests-pending.json`. Each is a mixin or macro on a model, so its test is a model in `dx-tests/virtualized/` (`scripts/type-tests/virtualized.ts:1`). A model declares the members by hand today: `packages/discard/README.md:27-37` and `packages/state-machines-activemodel/README.md`, which also has to `declare static attribute` because `include(this, Attributes)` does not type the class half.

## Acceptance criteria

- Each of the five has a type test of its README's model.
- The five leave `parity/type-tests-pending.json`.
- A README stops declaring a member that `trails-tsc` can type once `gem-model-macros-registered-with-trails-tsc` lands; the test holds what is left.
