---
title: "ruby-compat's cmp does not reach a record's compare, so sort raises on records"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

Surfaced in review of trails#8087, which added ruby-compat's `sort` (Ruby `Array#sort`, `vendor/ruby/v3.3.11/array.c:3473` / `sort_2` `:3301`) over `cmp`.

`cmp` (`packages/ruby-compat/lib/comparable.ts`) is Ruby's `a <=> b`. It dispatches to the receiver's own `<=>` only when that is spelled `compareTo` (`isComparable`) or `cmp` (`isCmpSpelling`). The repo's settled spelling for a ported `<=>` is `compare`: `ActiveRecord::Core#<=>` (`activerecord/lib/active_record/core.rb:666`) is `compare` in `packages/activerecord/lib/core.ts`. `cmp` never reaches it, so it falls through to `rb_obj_cmp` (`rbEqual(a, b) ? 0 : null`).

Consequence: `sort([topic2, topic1])` for two unequal records of the same class raises `ArgumentError: comparison of Topic with Topic failed`. In Ruby, `test_successful_comparison_of_like_class_records` (`vendor/rails/v8.1.4.1/activerecord/test/cases/base_test.rb:663`) gets `[topic_1, topic_2]`, ordered by id.

"successful comparison of like class records" is ported (`packages/activerecord/test/cases/base.test.ts`),
but it sorts with `.sort((a, b) => a.compare(b))`, so it never reaches `cmp` and hides the gap. `cmp` calls a
receiver's `compare` only when both sides are a Ruby `Time` (`comparable.ts:101-104`).

A plain dispatch from `cmp` to `compare` would not end. `Core#compare` calls `cmp(this, otherObject)` for an
operand that is not of the receiver's class (`packages/activerecord/lib/core.ts:348-354`), where Rails calls
`super`, which is `Object#<=>`.

## Acceptance criteria

- [ ] `cmp(a, b)` answers a record's own `<=>`, so `sort([topic2, topic1])` orders by id.
- [ ] `Core#compare`'s `super` arm answers what `Object#<=>` does (0 for the same or an equal object, else
      `null`) without coming back to `compare`. A test compares a record with an unlike operand.
- [ ] "successful comparison of like class records" sorts with ruby-compat's `sort`, as
      `[topic_2, topic_1].sort` does, with its name and expected value unchanged. It fails on baseline.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`sort([b, a])` on two records raises "comparison of Topic with Topic failed".
