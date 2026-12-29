---
title: "QueryAttribute wraps a type in an invented DelegatingType"
status: draft
updated: 2026-12-29
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/lib/relation/query-attribute.ts:10-32` declares `DelegatingType` and
`ensureType`, and the `QueryAttribute` constructor wraps any `type` that is not a `ValueType` in one.
Rails has neither: `QueryAttribute#initialize` is `super` and then the serialized / mutable arms
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_attribute.rb:8-22`), and the
attribute holds the type it was given.

The wrapper changes equality. `ValueType#equals` compares class, precision, scale and limit, so any
two `DelegatingType`s are equal whatever they delegate to, where Rails would compare the two types.
`QueryAttribute#equals` also compares `valueForDatabase`, so this is not known to give a wrong
result today.

Converged shape: the constructor passes `type` through, and both declarations are deleted.

## Acceptance criteria

- `DelegatingType` and `ensureType` are gone, and the constructor calls `super(name, value, type)`.
- Callers that pass a type that is not a `ValueType` pass a real one, as Rails' callers do.
- The `relation` tests and "the query cache key" pass.
