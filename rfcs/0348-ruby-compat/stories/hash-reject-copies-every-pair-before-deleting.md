---
title: "ruby-compat: Hash#reject builds from the kept pairs, so _loadFromSql can call it as Rails does"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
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

Rails rejects the column types the model already has with one call
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/querying.rb:89`):

    column_types = column_types.reject { |k, _| attribute_types.key?(k) }

trails#12067 left `_loadFromSql` (`packages/activerecord/lib/querying.ts:274-278`)
as a hand-written loop under `@perf 3x — PERMANENT`, because ruby-compat's
`reject` (`packages/ruby-compat/lib/hash.ts`) costs more than the loop. Benched
on compiled output, Linux x64, Node 26, p10, for a six-column result (twelve
keys: each column by name and by index), every key rejected:

| form                                                | cost  |
| --------------------------------------------------- | ----- |
| `reject`                                            | 4.5us |
| `Object.fromEntries(Object.entries(h).filter(...))` | 2.3us |
| plain loop                                          | 1.2us |

`reject` is `deleteIf(dup(hash), block)`. On a plain object it copies every pair
into an `Object.create(null)` object and then `delete`s the rejected ones. The
likely cost is that copy plus the deletes; profile before relying on it.
`rb_hash_reject` (`vendor/ruby/v3.3.11/hash.c:2626`) also dups and deletes, but
the result is the same if the plain-object arm only copies the pairs it keeps.

`hash-delete-if-keep-if-reject-have-no-map-arm` changes what the same function
returns for a `Hash` and a bare `Map`. It does not cover cost; land the two in
either order, but re-read the other first.

## Acceptance criteria

- [ ] The plain-object arm of `reject` builds its result from the kept pairs
      only, with the same result as today: Ruby truthiness of the block, a
      null-prototype result, `__proto__` kept as an ordinary key, the receiver
      unchanged. The `Hash` arm is unchanged.
- [ ] A bench of the table above is in the PR body.
- [ ] `_loadFromSql` calls `reject(columnTypes, (k) => hasKey(attributeTypes, k))`
      as `querying.rb:89` does, and the loop and its `@perf` tag are deleted. If
      `reject` is still measurably slower than the loop, the PR body gives the
      numbers and `Post.find(id)` before and after.
