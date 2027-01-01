---
title: "activerecord: concat and delete do not flatten a relation, because .flat never sends to_ary"
status: draft
updated: 2026-10-02
rfc: "0082-ruby-ts-idiom-conversion-classes"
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

Ruby's `Array#flatten` (`vendor/ruby/v3.3.11/array.c:6476` `rb_ary_flatten`) sends `to_ary` to each
element; JS `flat(Infinity)` flattens only native arrays. CLAUDE.md § "Native first" keeps
`xs.flat(Infinity)` where every element is a plain value, and `ruby-compat-native-credits-and-sweep`
(RFC "Ruby values answer as MRI does") owns that rule. This story is what is left: the sites where an element can answer `to_ary`.

A loaded `Relation` answers `toAry` (`packages/activerecord/lib/relation.ts:770`), so Rails'
`post.comments.concat(relation)` and `delete(relation)` take the relation's records. In trails:

- `CollectionAssociation#concat` is `records.flat()` (`packages/activerecord/lib/associations/collection-association.ts:201`), one level and native arrays only. Rails is `records = records.flatten` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/collection_association.rb:132`).
- `CollectionAssociation#deleteOrDestroy` is `coerced.flat(Infinity)` (`:543`). Rails is `records = records.flatten` (`collection_association.rb:392`).

ruby-compat's `flatten` (`packages/ruby-compat/lib/array.ts`) sends `to_ary`.

## Acceptance criteria

- [ ] Both sites call ruby-compat's `flatten`, with a test that passes a loaded relation to each and fails on the current code.
- [ ] Any other `.flat(Infinity)` whose elements can answer `to_ary` is converged too; the rest stay native.
- [ ] `pnpm parity:api:calls` and `pnpm parity:api:calls:args` green with no new row.
