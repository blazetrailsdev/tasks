---
title: "hash-answers-the-ordering-operators"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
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

`packages/ruby-compat/lib/object.ts` answers the ordering operators in `rbFSend` (`RELOPS`, `isComparable`) and `rbObjRespondTo` (`_operatorBound`) for a Numeric, a String and a `Comparable`. A Ruby Hash defines them too: `rb_hash_le`, `rb_hash_lt`, `rb_hash_ge` and `rb_hash_gt` (`vendor/ruby/v3.3.11/hash.c:4668-4725`, bound at `:7268-7271`), and raise `TypeError` for an operand with no `to_hash`. trails answers `respond_to?(:>)` false and raises `NoMethodError` for the send.

`Flipper::Expressions::Comparable.call` (`vendor/flipper/v1.5.1/lib/flipper/expressions/comparable.rb:8-16`) can reach this with two Hash properties: `{ a: 1 } >= {}` is `true` in Ruby and `false` in trails. `Set#superset?` in `packages/ruby-compat/lib/set.ts` already probes `_hash` for `greaterThanOrEqual`.

A Ruby Set answers them too: `Set#<=`, `#<`, `#>=` and `#>` are aliases of `subset?`, `proper_subset?`, `superset?` and `proper_superset?` (`vendor/ruby/v3.3.11/lib/set.rb`), and raise `ArgumentError` for an operand that is not a set. trails answers `respond_to?(:>)` false for a `Set`.

## Acceptance criteria

- `rbFSend` and `rbObjRespondTo` answer `<`, `<=`, `>` and `>=` for a plain object, a `Map` and a `Hash`, with MRI's subset result and its `TypeError`, and for a `Set`, with MRI's result and its `ArgumentError`.
- A trails test pins the four operators against ruby 3.3.11.
