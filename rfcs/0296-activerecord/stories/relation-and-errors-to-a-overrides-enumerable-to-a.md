---
title: "relation-and-errors-to-a-overrides-enumerable-to-a"
status: draft
updated: 2026-12-26
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:dead` reports `to_a` spelled two ways along one ancestor chain, so neither class overrides the `toA` it inherits:

- `Relation#toArray` (`packages/activerecord/lib/relation.ts:774`), for `to_a` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb`).
- `Errors#toArray` (`packages/activemodel/lib/errors.ts:287`), for `to_a` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/errors.rb`).
- `Enumerable#toA` (`packages/ruby-compat/lib/enumerable.ts:1476`).

`relation.toA()` and `errors.toA()` therefore run the generic Enumerable body.

## Acceptance criteria

- `to_a` has one spelling on `Relation`, `Errors` and `Enumerable`.
- The `dualSpelling` rows for it leave `packages/activerecord/parity/dead-port-mark.json` and `packages/activemodel/parity/dead-port-mark.json`.
