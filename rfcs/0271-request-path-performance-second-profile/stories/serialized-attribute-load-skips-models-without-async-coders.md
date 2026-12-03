---
title: "Loading records skips the serialized-attribute walk for a model with no async coder"
status: in-progress
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: framework
packages: [activerecord]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11055
claim: "2026-12-03T16:26:45Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: null
closed-reason: null
---

## Context

`loadSerializedAttributes` (`packages/activerecord/lib/type/serialized.ts:119`)
runs for every loaded record (`packages/activerecord/lib/relation.ts:568,797`)
so a coder whose `load` is async is awaited before the record is read. Rails
has no counterpart: `Type::Serialized#deserialize`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/type/serialized.rb`)
loads lazily.

For each record it allocates a `Set`, builds the list of attribute-type keys,
looks every type up, and is itself an `async` function awaited in a loop, so a
twenty-record feed pays twenty promises and twenty walks for a model with no
serialized attribute at all.

On the 2026-12-02 profile (trails `f8fb864232`): 0.8% of busy CPU and 16.8 KB
per request, 5.4% of all bytes.

## Acceptance criteria

- [ ] Whether a model class has any attribute type that can need the await is
      decided once per class, by own-property memo, and reset when the class's
      attribute types change.
- [ ] For a class with none, and records with no loaded associations, the load
      path allocates nothing per record and awaits nothing.
- [ ] A model with an async coder, and a record whose loaded association has
      one, behave as now; the existing tests pass unchanged.
- [ ] The PR pastes per-record time and bytes for a twenty-record load of a
      model with no serialized attribute, before and after.

## Notes

`serialized-async-coder-detection-without-probing-load` (the
`activerecord-surfaced-deviations` RFC) changes how an async coder is detected.
This story is only about skipping the walk and is independent of it.
