---
title: "Hash, Map and Set answer respond_to?(:to_set)"
status: draft
updated: 2026-12-25
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Every Ruby Enumerable answers `to_set` (`vendor/ruby/v3.3.11/lib/set.rb:847`), so
`{a: 1}.respond_to?(:to_set)` is true and `{a: 1}.to_set` is a Set of
`[key, value]` pairs. In ruby-compat only an Array has the entry
(`packages/ruby-compat/lib/array.ts:1985`): `rbObjRespondTo(value, "toSet")` is
false for a plain object, a `Map` and a `Set`.

`Flipper::Typecast.to_set` asks `respond_to?(:to_set)` and then calls it, in one
branch (`vendor/flipper/v1.5.1/lib/flipper/typecast.rb:69-70`). The port
therefore has a branch Ruby does not, which tests for an Array, a `Map` and a
plain object before it reaches `rbObjRespondTo`
(`packages/flipper/lib/typecast.ts:83-87`).

Found in the review of trails#11866.

## Acceptance criteria

- [ ] `rbObjRespondTo(value, "toSet")` is true for a plain object, a `Map` and a
      `Set`, and stays false for a String and a number.
- [ ] `Typecast.toSet` has Ruby's single `respond_to?` branch, with no literal-name
      `rbFSend` (docs/porting/dispatch.md).
- [ ] The existing `Typecast` tests pass unchanged.
