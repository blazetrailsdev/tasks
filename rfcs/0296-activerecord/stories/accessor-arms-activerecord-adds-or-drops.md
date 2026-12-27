---
title: "accessor-arms-activerecord-adds-or-drops"
status: draft
updated: 2026-12-27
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

Uncovered by `compare-a-set-accessor-with-its-ruby-writer`, which pairs a Ruby `x=` with its `set x` accessor and the two halves of a get/set pair apart. Before it these bodies were in no arms row. List them with `pnpm parity:api:arms:report`. Line numbers are from that PR.

- `CollectionAssociation#target=`: `packages/activerecord/lib/associations/collection-association.ts:35` against `vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/collection_association.rb:289`. Adds an `if (isThenable(replaced))` whose `.catch` reports the error and drops it.
- `CompositePrimaryKey#id=`: `packages/activerecord/lib/attribute-methods/composite-primary-key.ts:35` against `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/composite_primary_key.rb:26`. Rails passes `zip` a block. ruby-compat's `zip` (`packages/ruby-compat/lib/array.ts:1622`) is the blockless arm, so the port adds a `forEach`.
- `Association#target`: `packages/activerecord/lib/associations/association.ts:44` against `vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/association.rb:53`. Lacks the arm that resolves a promise held in `@target`.
- `SignedId.signed_id_verifier`: `packages/activerecord/lib/signed-id.ts:61` against `vendor/rails/v8.1.4.1/activerecord/lib/active_record/signed_id.rb:96`. The `@signed_id_verifier ||=` memo is written as an `if`.

## Acceptance criteria

- `pnpm parity:api:arms:report` lists none of the pairs above, or the arm left over carries an `@inventedArm` receipt whose language limit is stated in the PR.
