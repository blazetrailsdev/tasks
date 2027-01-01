---
title: "ruby-compat: Hash#reject keeps the default, and dup / deleteIf lose a bare Map's entries"
status: draft
updated: 2026-12-07
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: hashes-and-equality
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 70
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`deleteIf`, `keepIf` and `reject` in `packages/ruby-compat/lib/hash.ts` now walk
a ruby-compat `Hash`. Three gaps are left, each reproduced by a probe. Checked against trails `296bd62ad9` on 2026-12-28.

- `reject` (`:739`) is `deleteIf(dup(hash), block)`, so the result keeps the
  receiver's default. `rb_hash_reject` (`vendor/ruby/v3.3.11/hash.c:2626`) uses
  `hash_dup_with_compare_by_id` (`hash.c:1563`), which allocates a bare Hash:
  `Hash.new(7).tap { _1[:a] = 1 }.reject { false }.default` is `nil` in Ruby and
  `7` in trails. The private `hashDupWithCompareById` (`:1235`) already does this.
- `dup` (`:1166`) of a bare `Map` that is not a `Hash` answers `{}`, losing its
  entries.
- `deleteIf` (`:708`) of a bare `Map` removes nothing.

## Acceptance criteria

- [ ] `reject` dups through `hashDupWithCompareById`, keeping
      `compare_by_identity` and dropping the default.
- [ ] `dup`, `deleteIf`, `keepIf` and `reject` of a bare `Map` act on its entries.
      `dup` answers a new `Map`, and the receiver of `dup` and `reject` is unchanged.
- [ ] A test in `packages/ruby-compat/test/hash.trails.test.ts` pins each arm,
      checked against `ruby`.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`reject` keeps the receiver's default, 7, where Ruby drops it. `deleteIf` on a `Map` removes nothing. This story owns the `Map` arm of `dup`, which `hash-merge-drops-a-map-receivers-entries` needs.
