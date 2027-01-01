---
title: "Hash#merge drops the entries of a Map receiver"
status: draft
updated: 2026-12-26
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: hashes-and-equality
packages: ["ruby-compat"]
deps: ["hash-delete-if-keep-if-reject-have-no-map-arm"]
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`merge` (`packages/ruby-compat/lib/hash.ts:334`) is `update(dup(hash), ...others)`. `dup`
(`packages/ruby-compat/lib/hash.ts:1166`) copies a `Hash`, and takes every other receiver as a
plain object: `Object.assign(Object.create(null), hash)`. A native `Map` has no own properties, so
its entries are lost without an error:

- `merge(new Map([["a", 1]]), { b: 2 })` answers `{ b: 2 }`.
- `update(new Map([["a", 1]]), { b: 2 })` answers `Map { a => 1, b => 2 }`.
- `merge({ b: 2 }, new Map([["a", 1]]))` answers `{ b: 2, a: 1 }`.

So only the receiver is wrong. In MRI, `rb_hash_merge` (`vendor/ruby/v3.3.11/hash.c:4144`) is
`rb_hash_update` over `copy_compare_by_id(rb_hash_dup(self), self)`, and keeps every pair of the
receiver. trails#11872 hit this and called `update` on a fresh copy instead.

## Acceptance criteria

- [ ] `merge` on a `Map` receiver keeps its entries and leaves the receiver unchanged.
- [ ] The conflict-block form of `merge` works on a `Map` receiver.
- [ ] A test covers both.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`merge(new Map([["a", 1]]), { b: 2 })` answers `{"b"=>2}`. Ruby keeps both pairs. `hash-delete-if-keep-if-reject-have-no-map-arm` owns the `Map` arm of `dup` and comes first. That should fix the plain form, so what is left here is the conflict-block form and the tests.
