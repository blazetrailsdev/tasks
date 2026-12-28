---
title: "activemodel: API, Attributes and SerializeCastValue initialize are inlined into their includers' constructors"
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

The inlining this story asked for is on main: `Model`'s constructor holds
`ActiveModel::API#initialize`'s body (`packages/activemodel/lib/model.ts:149`) and
`ValueType`'s constructor carries the `SerializeCastValue#initialize` tag
(`packages/activemodel/lib/type/value.ts:31`), as the operator ruled on
2026-11-18 (trails `docs/porting/modules.md`, "A module's `initialize` is inlined
into the constructor"). Enrolling activemodel in the missing-tag arm of
`parity:api:inlined` is now owned by `inlined-from-tags-enroll-all`
(`packages/activemodel/parity.config.ts:6`). Checked against trails `296bd62ad9` on 2026-12-28.

One piece remains. `SCOPED_SKIP_GROUPS` still skips `initialize` in `api.rb`
(`parity/conventions.ts:591-609`). Its reason says the port keeps an exported
`initialize` function that each including class calls, which is no longer true.

## Acceptance criteria

- The `api.rb` `initialize` entry in `SCOPED_SKIP_GROUPS` is deleted.
- `parity:api` pairs `ActiveModel::API#initialize` with the constructor that holds
  its body. If it does not, the fix is in the comparer or in the tags, not a new
  skip.
