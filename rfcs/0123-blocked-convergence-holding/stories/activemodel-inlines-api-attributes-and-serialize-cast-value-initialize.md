---
title: "activemodel: API, Attributes and SerializeCastValue initialize are inlined into their includers' constructors"
status: blocked
updated: 2026-10-14
rfc: "0123-blocked-convergence-holding"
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
claim: "2026-10-14T03:12:24Z"
assignee: "activemodel-inlines-api-attributes-and-serialize-cast-value-initialize"
blocked-by: "owner decision pending: API#initialize can only become Model's constructor once every ActiveModel::Attributes includer (~273 classes, all extends Model) gets its own constructor seeding @attributes before API's assign; owner chose (2026-10-14) to defer API+Attributes. SerializeCastValue#initialize shipped separately."
closed-reason: null
---

## Context

The inlining this story asked for is on main. `Model`'s constructor is `ActiveModel::API#initialize`'s body with the guarded `Attributes#initialize` segment tagged (`packages/activemodel/lib/model.ts:147-158`), which the operator ruled on 2026-11-18 (trails `CLAUDE.md`, "A module's `initialize` is inlined into the constructor"). `ValueType`'s constructor carries the `SerializeCastValue#initialize` tag (`type/value.ts:32`, trails#8894). No `defineMethod("initialize", …)` and no `@missingRailsCall assign_attributes` receipt is left, and `activemodel-api-initialize-concern-constructor` is closed.

Two pieces remain. activemodel is not in `MISSING_TAG_PACKAGES` (`packages/parity/lib/api-compare/lint-inlined-from.ts:56`), so a missing tag there is not gated. And `SCOPED_SKIP_GROUPS` in `parity/conventions.ts:994-1010` still skips `initialize` in `api.rb`. Its reason says the port keeps an exported `initialize` function that each including class calls, which is no longer true.

## Acceptance criteria

- The `api.rb` `initialize` entry in `SCOPED_SKIP_GROUPS` is deleted.
- `parity:api` pairs `ActiveModel::API#initialize` with the constructor that holds its body. If it does not, the fix is in the comparer or in the tags, not a new skip.
- activemodel is added to `MISSING_TAG_PACKAGES`, and `pnpm parity:api:inlined` passes with every missing tag it reports written.
