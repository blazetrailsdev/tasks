---
title: "trails-tsc-follows-a-model-passed-to-another-files-static-method"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12081
claim: "2026-12-30T18:18:56Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

A static method in another file is followed only for a list passed to it, not for a model (trails#12068). In `packages/activerecord-cli/lib/type-virtualization/module-links.ts`, `importedNodes` takes `withStatics` for a list (`isChanged` in `walker.ts`) and leaves it off where a write's receiver is a parameter (`linkedTo(expression)` in `add`), so the callers of a static method are never read.

`export class Lists { static clear(k) { k.skipTimeZoneConversionForAttributes = []; } }`, called as `Lists.clear(Post)` from another file, leaves the column `TimeWithZone` in `trails-tsc` and the editor plugin. An imported plain function, or the same class in the same file, types it `TimeWithZone | Time`. Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

## Acceptance criteria

- `Lists.clear(Post)` types the column `TimeWithZone | Time` in both tools, and `Lists.clear(User, Post)` flags only the model whose parameter is written.
- A static method that writes no list flags nothing.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
