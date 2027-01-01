---
title: "Hash#merge drops the entries of a Map receiver"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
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

`merge(new Map([["a", 1]]), { b: 2 })` answers `{"b"=>2}`. Ruby keeps both pairs. The cause is `dup`, which has no `Map` arm.

Left out of the RFC "Ruby values answer as MRI does", which puts native JS, speed and a smaller ruby-compat first. A caller that holds a `Map` can copy it with `new Map(map)`. Look for that fix first.
