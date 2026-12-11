---
title: "Relation#clone at or under 1% of busy CPU: rig pass, then the own-getter probe"
status: blocked
updated: 2026-12-09
rfc: "0000-request-path-tail-latency-and-gc-promotion"
cluster: request-path-cpu
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-09T20:50:32Z"
assignee: "query-cache-store-clear-spells-map-clear"
blocked-by: "needs operator-dispatched paired rig CPU pass on main (AWS)"
closed-reason: null
---

## Context

trails#11274 took `rbObjClone` of a feed Relation (21 own fields) from about 5,670 ns to 3,050 ns
locally (`scripts/bench/activerecord-relation-clone.mts`, best of 15 runs of 200,000 calls):
`_plainDataClone` (`packages/ruby-compat/lib/include.ts`) builds the copy as
`{ __proto__: proto, ...obj }`, walks the prototype chain once for `Date` / `Map` / `Set`, and
`Relation#reset` assigns `null` as Rails assigns `nil`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/relation.rb:1204-1214`).

`relation-clone-cost-below-one-percent` asked for `rbObjClone` under `Relation#clone` at or under 1% of
busy CPU on a rig CPU pass. No rig pass was run. By the local parts `_plainDataClone` itself fell about
38%, which scales the rig's 1.77% to about 1.1%, so the criterion is probably not met.

Measured in trails#11274: the Proxy in `Relation.prototype`'s chain costs nothing at object creation
(`Object.create(proto)` 12 ns with it, 15 ns without; `Object.setPrototypeOf({}, proto)` about 155 ns
either way). What remains is mostly the own-getter probe, `_lookupGetter.call(obj, key)`, about 50 ns
per key, which walks the chain through the Proxy for every own key. No cheaper descriptor-free test
for "this own key is an accessor" was found. Candidates not tried: skipping the probe for an object
whose class has never defined an own accessor on an instance (a per-class fact recorded where such a
definer runs), or fewer own fields on a Relation.

## Acceptance criteria

- A paired rig CPU pass on main records `rbObjClone` under `Relation#clone` as a share of busy CPU, in
  the story.
- If it is above 1%, the share falls to 1% or under with no per-key descriptor allocation, and with
  `packages/activerecord/test/cases/relation/clone-fast-path.trails.test.ts` green.
- A before/after run of `scripts/bench/activerecord-relation-clone.mts` is recorded in the story.
