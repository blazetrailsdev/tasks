---
title: "plan gems counts the methods a gem adds to models and relations"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: gems
packages: ["app-parity"]
deps: ["readiness-follows-ported-gem-classes-and-modules"]
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

A gem that only adds methods to models or relations is listed as `possibly unused`.
`activerecord-import` adds `Book.import`, and `active_record_union` adds `Book.all.union(…)`.
`call` in `packages/app-parity/lib/gem-order.ts` reads only calls without a receiver and
`config.<gem>`, so neither counts, and a user may take a gem the app needs for a dead one.

## Acceptance criteria

- [ ] A call that readiness leaves unknown on a receiver it knows to be a model or a relation
      is a site of an unported gem that defines the method in a module.
- [ ] `Book.import([…])` and `Book.all.union(other)` each have a test.
- [ ] A call on a receiver of unknown type does not count.
- [ ] The README's definition of a call site says so.
