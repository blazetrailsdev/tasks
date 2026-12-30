---
title: "trails-tsc-tells-var-and-destructured-names-apart-across-files"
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

The editor plugin and `trails-tsc` decide whether another file's static method changes a `skipTimeZoneConversionForAttributes` list by matching names (`isChangedLater` in `packages/activerecord-cli/lib/type-virtualization/walker.ts`). trails#12068 tells parameters and `const` / `let` locals apart by binding (`heldKey`). Two forms are still matched by text, so a method that only reads the list types the column `TimeWithZone | Time`:

- `var` locals: `static add(l) { var n = [...l]; n.push("a"); } static b(l) { var n = l; this.add([]); return n.join(); }`, called as `Lists.b(Post.skipTimeZoneConversionForAttributes)`. `heldKey` leaves `var` out because `scopeOf` in `module-links.ts` gives it its block and not its function.
- A destructured parameter: `static add({ l }) { l.push("a"); } static b({ l }) { this.add({ l: [] }); return l.join(); }`, called with `{ l: Post.skipTimeZoneConversionForAttributes }`. The property name `l` in `{ l: [] }` counts as holding the list.

The type is wider than needed, never too narrow. Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`. `value-flow.ts` already resolves both forms inside one file.

## Acceptance criteria

- Both forms leave the column `TimeWithZone` in `trails-tsc` and the editor plugin.
- A `var` hoisted out of its block that does change the list still types the column `TimeWithZone | Time`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
