---
title: "Relation#loadAsync's Result arm walks an always-empty batch"
status: draft
updated: 2026-12-29
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Relation#loadAsync` (`packages/activerecord/lib/relation.ts:590-603`) has an arm
for a bare `Result` that instantiates records, builds a `prewarm` promise walking
`loadSerializedAttributes`, and parks it on `_loadResult`. The batch is always
empty: `execMainQuery` (`:868`) returns a bare `Result` only for `none`, a
contradiction or a null relation, and every `selectAll` path returns a promise or
a future.

Rails assigns the array and nothing else
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb`, `load_async`):

```ruby
if result.is_a?(Array)
  @records = result
else
  @future_result = result
end
@loaded = true
```

The walk and the `_loadResult` bookkeeping have no Rails counterpart and do no
work. Found while reviewing trails#12038.

## Acceptance criteria

- The `Result` arm assigns the (empty) records and nothing else, as Rails does:
  no `prewarm`, no `loadSerializedAttributes`, no `_loadResult`.
- `loadAsync` on `none()`, on a contradiction and on an eager-loading null
  relation still answers `[]` and `isLoaded`.
- Any receipt on `loadAsync` that covered only the removed code is deleted.
