---
title: "update! assigns through a class's own async writer before the generated setter"
status: in-progress
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11441
claim: "2026-12-14T18:56:04Z"
assignee: "electron-writebook-serves-assets-through-vite"
blocked-by: null
closed-reason: null
---

## Context

`record.update!(body: x)` on an `ActionText::RichText` assigns through the generated `body` setter and skips the async `setBody` writer, so `examples/campfire/test/models/message/searchable.test.ts:76-77` calls `setBody` + `saveBang` where upstream calls `body.update!(body:)` (`vendor/campfire/v1.5.13/test/models/message/searchable_test.rb:35`). Stopping `read.ts` / `write.ts` from generating the setter for a class with its own `setX` fixed Searchable but broke `ActionText::ModelEncryptionTest`, which resolves `body=` through `rbModInstanceMethod` (`packages/ruby-compat/lib/include.ts`, `mnewUnbound`).

## Acceptance criteria

- `assign_attributes` from `update!` reaches a class's own async writer before the generated setter (`activemodel/lib/active_model/attribute_assignment.rb`, `_assign_attribute`'s `public_send("#{k}=")`), and encryption's `body=` lookup still resolves.
- `searchable.test.ts` restores upstream's `body.update!(body:)`.
