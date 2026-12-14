---
title: "activerecord: CollectionAssociation#load_target in-flight memo and #reader catch are arms Rails lacks"
status: blocked
updated: 2026-10-08
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: "2026-10-08T15:05:12Z"
assignee: "migration-compatibility-find-stringifies-the-version-in-one-call"
blocked-by: "Needs a repo-owner decision, not an agent one. Converging loadTarget/reader to collection_association.rb:35-44,272-279 reds five trails tests (has-many-mid-flight-reassignment x4, collection-association-reader-proxy x1): two loads started on one holder in one async context both merge, and a replace landing mid-load is overwritten by the load's merge; reader is a sync getter so its stale reload cannot be awaited. The only other outcome the story offers is ratifying the in-flight memo in CLAUDE.md as PERMANENT, which only the owner can ratify. Receipts stay CONVERGEABLE against this story."
closed-reason: null
---

## Context

Surfaced converging `activerecord-converge-invented-control-flow-arms-associations-part-2` (RFC 0178).

Rails' `CollectionAssociation#load_target`
(`vendor/rails/v8.0.2/activerecord/lib/active_record/associations/collection_association.rb:272-279`)
is one `if find_target?` arm, and `#reader` (`:35-44`) is `reload if stale_target?`.

trails' `loadTarget` (`packages/activerecord/src/associations/collection-association.ts`) adds three
arms Rails does not have: an in-flight memo (`if (this.#loadingTarget) return …`), a
`if (!this.isLoaded())` re-check inside the `.then`, and the `.finally` that clears the memo.
`reader` adds `if (reloaded instanceof Promise) reloaded.catch(() => {})`.

Removing them was tried in that PR and reds five trails tests that pin the behaviour:
`has-many-mid-flight-reassignment.trails.test.ts` (four cases: concurrent loads on one holder,
a replace landing mid-load) and `collection-association-reader-proxy.trails.test.ts`
("shares the stale reload's in-flight load with the proxy"). `reader` is a synchronous getter, so
its stale `reload` cannot be awaited; dropping the `.catch` leaves a rejected reload unhandled.

Both bodies carry `@inventedArm if` / `@inventedArm try` receipts pointing at this story.

## Acceptance criteria

- [ ] Decide whether the in-flight load memo is a ratifiable language shortcoming (one async
      context holding several in-flight promises, as CLAUDE.md § "The adapter lock defaults to a
      monitor" records for adapters). If so, add the CLAUDE.md section and re-tag the receipts
      `PERMANENT`; if not, converge `loadTarget` / `reader` to the Rails bodies.
- [ ] `pnpm parity:api:arms:throws` green with the receipts updated or removed.
