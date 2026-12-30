---
title: "trails-tsc-follows-a-list-stored-on-a-passed-object"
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
claim: "2026-12-30T20:42:46Z"
assignee: "trails-tsc-follows-a-list-stored-on-a-passed-object"
blocked-by: null
closed-reason: null
---

## Context

A `skipTimeZoneConversionForAttributes` list that another file's function stores on an object it was passed is missed when the caller reads it back by a dynamic key. With `export function f(q, o) { o.l = q; }` in another file:

- `const b: any = {}; f(Post.x, b); b[key].push("a");`
- `f(Post.x, b); for (const l of Object.values(b)) l.push("a");`

(`x` stands for the list.) The column stays `TimeWithZone`, but the list changes at run time, so the type is too narrow. The same function in the same file is followed, by `valueFlow` in `packages/activerecord-cli/lib/type-virtualization/value-flow.ts`. Across files, `isChangedLater` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` holds the name `l` the function assigns, and never the caller's argument `b`, because a call to a known function (`functionsOf(node).length > 0`) does not hold its other arguments. Found in review of trails#12081; `main` misses it as well. Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

## Acceptance criteria

- Both forms type the column `TimeWithZone | Time` in `trails-tsc` and the editor plugin, for a plain function and for a static method.
- A function that only reads the list and does not store it on its other argument still leaves the column `TimeWithZone`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
