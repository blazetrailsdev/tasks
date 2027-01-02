---
title: "merge with a grouped relation types the calculation's keys"
status: ready
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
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

Since trails#12200 a grouped calculation is a `Hash` keyed by `group`'s arguments, which the relation carries as its fourth type parameter. `merge` drops them when the other relation is grouped: its type gives `unknown[]` (`packages/activerecord/lib/relation.ts:2447-2454`), so the key is `GroupKey`, which is `unknown` (`packages/activerecord/lib/relation/calculations.ts:538`). `Post.all().merge(Post.group("title")).count()` is a `Hash<unknown, number>`, where `Post.group("title").count()` is a `Hash<string, number>`.

In Rails, `Merger#merge` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/merger.rb:52-71`) applies the other relation's `group_values` with the rest of `NORMAL_VALUES`, and `execute_grouped_calculation` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/calculations.rb:528`) keys the Hash by the merged list. The values are right in trails. Only the type is wide.

The converged shape: `merge` with a grouped relation answers this relation's group parts followed by the other's, as `GroupedParts` does for a second `group`. Where either side's parts are not known, the key stays `GroupKey`.

## Acceptance criteria

- [ ] `Post.all().merge(Post.group("title")).count()` is a `Hash<string, number>`
- [ ] `Post.group("title").merge(Post.group("published")).count()` is keyed by `[string, boolean]`, in the order the query gives
- [ ] `packages/activerecord/dx-tests/query-chaining.test-d.ts` covers both and fails before the change
