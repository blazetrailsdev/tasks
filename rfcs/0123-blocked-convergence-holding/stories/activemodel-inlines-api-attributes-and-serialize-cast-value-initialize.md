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
est-loc: 300
priority: null
pr: null
claim: "2026-10-14T03:12:24Z"
assignee: "activemodel-inlines-api-attributes-and-serialize-cast-value-initialize"
blocked-by: "owner decision pending: API#initialize can only become Model's constructor once every ActiveModel::Attributes includer (~273 classes, all extends Model) gets its own constructor seeding @attributes before API's assign; owner chose (2026-10-14) to defer API+Attributes. SerializeCastValue#initialize shipped separately."
closed-reason: null
---

## Context

This RFC § Design: a module's `initialize` is inlined into the constructor of each class that includes or prepends it, at the position Ruby's `super` occupies, and the constructor carries one `@inlinedFrom Module#initialize` tag per segment in chain order.

Rails definitions in scope:

- `ActiveModel::API#initialize` (`vendor/rails/v8.0.2/activemodel/lib/active_model/api.rb:80`)
- `ActiveModel::Attributes#initialize` (`vendor/rails/v8.0.2/activemodel/lib/active_model/attributes.rb:106`)
- `ActiveModel::Type::SerializeCastValue#initialize` (`vendor/rails/v8.0.2/activemodel/lib/active_model/type/serialize_cast_value.rb:41`)

How each is ported today has not been read: it may run through `initializeIncludedModules`, be an exported `initialize` function a constructor calls, already be inlined by hand, or sit in an unported file. Start by reading each site and its includers.

trails sites: `packages/activemodel/src/api.ts:21-27` (the exported `initialize` and its `defineMethod`), `attributes.ts:71`, `type/value.ts:46`, and `Model`'s constructor at `model.ts:122`, which carries `@missingRailsCall assign_attributes — CONVERGEABLE activemodel-api-initialize-concern-constructor`.

## Acceptance criteria

- Each listed `initialize` body is inlined into the constructor of every class that includes or prepends its module, at Ruby's `super` position, line for line.
- Each such constructor carries an `@inlinedFrom` tag, in chain order, for every segment whose Rails `def` is in a different Ruby file from the one the constructor's file mirrors; a same-file segment is inlined untagged. No `initialize` function or `defineMethod("initialize", …)` remains for these modules.
- A module in an unported file is left alone and named in the PR body.
- The package is enrolled in the missing-tag arm of the staleness gate in this PR.
- Where one module's body lands in more than one constructor, the PR body states how many.
- `Model`'s constructor is `API#initialize`'s body, and the `@missingRailsCall assign_attributes` receipt is deleted.
- The `api.rb` `initialize` entry in `SCOPED_SKIP_GROUPS` is deleted.
- `activemodel-api-initialize-concern-constructor` (RFC 0123) is closed by this PR.

## Re-checked 2026-12-14

The owner decision this waited on was given on 2026-11-18 (root `CLAUDE.md`, "A module's `initialize` is inlined into the constructor": a segment behind an `isModuleIncluded` guard). `Model`'s constructor is now `API#initialize`'s body with the guarded `Attributes` segment, and `SerializeCastValue` shipped in trails#8894.

What is left is the `api.rb` `initialize` entry in trails' `parity/conventions.ts` (`SCOPED_SKIP_GROUPS`): delete it, and let `parity:api` score the constructor. `activemodel-api-initialize-concern-constructor` is already closed.
