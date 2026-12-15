---
title: "Retire idsName: constructor dispatch resolves the ids writer via the generated method"
status: blocked
updated: 2026-12-14
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "activerecord"
deps:
  - sync-collection-mass-assignment-refuses-rails-replace
  - recut-0087-era-stories-against-the-assignment-io-amendment
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: "2026-09-25T15:39:53Z"
assignee: "query-cache-registry-unpaired-in-parity-api"
blocked-by: "waits on recut-0087-era-stories-against-the-assignment-io-amendment: sync-collection-mass-assignment-refuses-rails-replace closed PERMANENT (trails#10975), so the receipt at builder/collection-association.ts:12 needs a verdict against the RFC 0087 amendment"
closed-reason: null
---

## Context

trails#7797 added `idsName(name)` in `packages/activerecord/src/associations/builder/collection-association.ts` with a `@noRailsEquivalent PERMANENT` receipt. It exists only because `base.ts` `_collectionIdsKeyOwner` / `_extractAssociationAttrs` sort constructor attribute keys ahead of time, to defer `xIds` keys past `super()`.

Rails builds the name inline in each generated method (`vendor/rails/activerecord/lib/active_record/associations/builder/collection_association.rb:60-76`), and the constructor dispatches each key with `public_send("#{k}=")` (`activemodel/lib/active_model/attribute_assignment.rb`), so nothing consumes the name outside the builder.

## Converged shape

The constructor path finds the ids writer through the generated `#{k}=` method (the `respond_to?` analogue, `rbObjRespondTo`) instead of re-deriving the name. `idsName` is inlined back into `defineReaders`/`defineWriters` and the receipt is deleted.

## Acceptance criteria

- [ ] `idsName` export and its receipt are removed; `base.ts` does not derive the `Ids` name.
- [ ] `collection-persisted-setter-throws.trails.test.ts` constructor-form cases still pass.
- [ ] `parity:api:extra:gate` stays green.
