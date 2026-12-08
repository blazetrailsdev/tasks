---
title: "relation-clone-cost-below-one-percent"
status: in-progress
updated: 2026-12-08
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11274
claim: "2026-12-08T18:38:34Z"
assignee: "execution-context-and-query-cache-clear-spell-map-clear"
blocked-by: null
closed-reason: null
---

## Context

After trails#11239, `_plainDataClone` (`packages/ruby-compat/lib/include.ts`) is 1.77% of busy CPU
on the rig (c7i.4xlarge, 4,000 VUs), down from 2.75%. All of it is called from `Relation#clone`
(`packages/activerecord/lib/relation.ts`, `rbObjClone(this)`; Rails `Relation#spawn`,
`vendor/rails/v8.0.5.2/activerecord/lib/active_record/relation/spawn_methods.rb:9`). Within the
function, the line-level profile is: `Object.setPrototypeOf` of the spread copy 32%, the own-getter
probe 22%, the spread 17% and `Object.values` 11%. The prototype set is costly because
`Relation.prototype`'s chain holds `_placeholderFields` over a Proxy
(`CLASS_SPECIFIC_RELATION_HANDLER`, `relation.ts`). The no-per-key-descriptor rule from
`plain-data-clone-without-per-key-descriptors` stands.

## Acceptance criteria

- `rbObjClone` under `Relation#clone` at or under 1% of busy CPU on a rig CPU pass, with no
  per-key descriptor allocation.
- First measure the cost of creating an object on `Relation.prototype` (an `Object.create` or a
  prototype set) with the Proxy in the chain and without it, and record it in the story.
- A before-and-after `rbObjClone` benchmark of a feed Relation, recorded in the story.
