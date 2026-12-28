---
title: "base.test.ts sorts records through ruby-compat's sort"
status: draft
updated: 2026-12-07
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Surfaced in review of trails#8087, which added ruby-compat's `sort` (Ruby `Array#sort`, `vendor/ruby/v3.3.11/array.c:3473` / `sort_2` `:3301`) over `cmp`.

`cmp` (`packages/ruby-compat/lib/comparable.ts`) is Ruby's `a <=> b`. It dispatches to the receiver's own `<=>` only when that is spelled `compareTo` (`isComparable`) or `cmp` (`isCmpSpelling`). The repo's settled spelling for a ported `<=>` is `compare`: `ActiveRecord::Core#<=>` (`activerecord/lib/active_record/core.rb:666`) is `compare` in `packages/activerecord/lib/core.ts`. `cmp` never reaches it, so it falls through to `rb_obj_cmp` (`rbEqual(a, b) ? 0 : null`).

Consequence: `sort([topic2, topic1])` for two unequal records of the same class raises `ArgumentError: comparison of Topic with Topic failed`. In Ruby, `test_successful_comparison_of_like_class_records` (`vendor/rails/v8.1.4.1/activerecord/test/cases/base_test.rb:663`) gets `[topic_1, topic_2]`, ordered by id.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `cmp` dispatches to a receiver's `compare` (`packages/ruby-compat/lib/comparable.ts`).
- "successful comparison of like class records" is ported (`packages/activerecord/test/cases/base.test.ts`), but it sorts with `.sort((a, b) => a.compare(b))`, so it never reaches `cmp`.

## Acceptance criteria

- [ ] That test sorts with ruby-compat's `sort`, as `[topic_2, topic_1].sort` does, with its name and expected value unchanged.
