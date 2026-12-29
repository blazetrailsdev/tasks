---
title: "readonly-bang-on-a-record-answers-true"
status: draft
updated: 2026-12-29
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `readonly!` is `@readonly = true`, so it answers `true`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/core.rb:767-769`). trails' `readonlyBang`
(`packages/activerecord/lib/core.ts:391-394`) sets the flag and returns the record, and its two
signatures say so: `readonlyBang(): this` in `core.ts:79` and in the `Base` interface
(`packages/activerecord/lib/base.ts`). Found in review of trails#12007.

This is the record's `readonly!`, not `Relation#readonly!`, which does return the relation.

## Acceptance criteria

- [ ] `readonlyBang` on a record answers `true`, and both signatures say so.
- [ ] No caller under `packages/` or `examples/` uses the returned record.
