---
title: "activemodel: parity:api pairs API#initialize with Model's constructor"
status: draft
updated: 2026-12-28
rfc: "0295-activemodel"
cluster: conversion
packages: ["activemodel"]
deps:
  [
    "parity-api-credits-module-initialize-through-inlined-from",
    "call-gate-compares-a-tagged-constructor-against-the-inlined-bodies",
    "inlined-from-staleness-gate-both-directions",
  ]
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

The inlining this story asked for is on main: `ValueType`'s constructor carries the
`SerializeCastValue#initialize` tag (`packages/activemodel/lib/type/value.ts:31`), and
`Model`'s constructor carries the `Attributes#initialize` tag
(`packages/activemodel/lib/model.ts:149`), as the operator ruled on 2026-11-18 (trails
`docs/porting/modules.md`, "A module's `initialize` is inlined into the constructor").
Enrolling activemodel in the missing-tag arm of `parity:api:inlined` is owned by
`inlined-from-tags-enroll-all` (`packages/activemodel/parity.config.ts:6`). Checked against trails `296bd62ad9` on 2026-12-28.

`ActiveModel::API#initialize`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/api.rb:80-84`) is not measured yet:

- `Model`'s constructor (`model.ts:151`) ends in its body, `assignAttributes` when
  the attributes are not `nil`, but has no `@inlinedFrom ActiveModel::API#initialize`
  tag. `Base` (`packages/activerecord/lib/base.ts:1198`) and actiontext's
  `ContentAttachment` have one.
- `SCOPED_SKIP_GROUPS` still skips `initialize` in `api.rb`
  (`parity/conventions.ts:591-609`). Its reason says the port keeps an exported
  `initialize` function that each including class calls, which is no longer true.

## Acceptance criteria

- `Model`'s constructor carries the `@inlinedFrom ActiveModel::API#initialize` tag.
- The `api.rb` `initialize` entry in `SCOPED_SKIP_GROUPS` is deleted.
- `parity:api` pairs `ActiveModel::API#initialize` with `Model`'s constructor. If it
  does not, the fix is in the comparer, not a new skip.
- `pnpm parity:api:inlined` and `pnpm parity:api:calls` are green.
