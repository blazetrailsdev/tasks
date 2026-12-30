---
title: "trails-tsc types associations declared in a concern included hook"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12063
claim: "2026-12-30T04:45:46Z"
assignee: "trails-tsc-follows-skip-time-zone-lists-across-imports"
blocked-by: null
closed-reason: null
---

## Context

trails-tsc types association readers from `this.hasMany(...)` calls in a model's static block, but not from those a concern makes in its `included` hook (`examples/electron-writebook/app/models/book/accessable.ts` `has_many :accesses`, `leaf/editable.ts` `has_many :edits`, `concerns/positionable.ts` scopes). The example adds `declare accesses: CollectionProxy<Access>` etc. by hand.

## Acceptance criteria

- trails-tsc derives association and scope types declared in an `included` hook of a concern a model includes, and the example's hand-written `declare`s for them are deleted.
