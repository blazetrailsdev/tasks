---
title: "app-parity reads Sorbet's generic constructors as the plain classes"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12129
claim: "2026-12-31T17:29:51Z"
assignee: "app-parity-reads-calls-on-block-parameters-and-self"
blocked-by: null
closed-reason: null
---

## Context

Finding 19 of the review of trails#12103. `trails-parity` is a tool with no Rails counterpart.

`packages/app-parity/lib/sorbet.rb` blanks Sorbet's annotations and unwraps `T.let`, `T.must` and the like, but leaves the
generic constructors. `T::Array[Integer].new` is read as `T::Array.[]` and `T::Array.[].new`, both unresolved, and
`T::Hash[Symbol, String].new` hides the type of what is called on it. The README says that the app is read as if its
annotations were not there.

## Acceptance criteria

- `T::Array[X]`, `T::Hash[K, V]` and `T::Set[X]` in value position are read as `Array`, `Hash` and `Set`, with every line number kept.
- `T::Array[Integer].new.zork` is reported on `Array`, and no `T::` name is left in the readiness output. A test holds both.
