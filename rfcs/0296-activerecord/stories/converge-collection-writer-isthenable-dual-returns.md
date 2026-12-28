---
title: "converge-collection-writer-isthenable-dual-returns"
status: blocked
updated: 2026-12-14
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps:
  - recut-0087-era-stories-against-the-assignment-io-amendment
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: "waits on recut-0087-era-stories-against-the-assignment-io-amendment: sync-collection-mass-assignment-refuses-rails-replace closed PERMANENT (trails#10975), so each receipt here needs sorting into ratified refusal or still convergeable"
closed-reason: null
---

## Context

Split out of `converge-invented-association-scope-and-key-helpers`, which
converged `invokeScopeLambda`, `applyAssociationScope` and
`normalizeAssociationKey` but could not delete `isThenable`
(`packages/activerecord/lib/associations/collection-association.ts`).

`isThenable` is the probe behind the collection writers' sync/async dual
returns: `CollectionAssociation#concat`, `#concatRecords`, `#replace`,
`#deleteOrDestroy`, `#removeRecords`, `#addToTarget` and `replaceRecords`
(collection-association.ts), `HasManyAssociation#concatRecords`
(has-many-association.ts) and the through writers in
has-many-through-association.ts. Rails' bodies are plain awaitable-free
sequences (`collection_association.rb:131` `concat`, `:246` `replace`, `:285` `add_to_target`,
`:389` `delete_or_destroy`, `:403` `remove_records`, `:442` `concat_records`).

The dual shape exists only so `CollectionAssociation#syncWrite` — reached from
the constructor's association dispatch (`base.ts` `_dispatchAssociationAttrs`)
— can run `replace` synchronously on a new owner. Making the bodies always
`async` defers their target writes past the constructor's synchronous
readers. `sync-collection-mass-assignment-refuses-rails-replace` closed `PERMANENT:` (trails#10975), so the sync
arm stays for that dispatch. `recut-0087-era-stories-against-the-assignment-io-amendment` now has to sort each
receipt here into a ratified refusal or one that can still converge, and this story waits on it. The criteria
below cover the second kind only.

## Acceptance criteria

- [ ] The collection writer bodies listed above return one shape (awaitable),
      matching the Rails control flow, with no thenable probe.
- [ ] `isThenable` is deleted, with its `@noRailsEquivalent` receipt.
- [ ] `pnpm parity:api:extra:gate` stays green; no name gains a new receipt.
