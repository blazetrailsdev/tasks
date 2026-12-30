---
title: "trails-tsc-reads-the-result-of-another-files-call-as-computed"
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

The result of a call that only reads a `skipTimeZoneConversionForAttributes` list counts as the list when the function is in another file. `isChangedLater` in `packages/activerecord-cli/lib/type-virtualization/walker.ts` holds whatever a call passed the list returns, so a later `push` of that value types the column `TimeWithZone | Time`. With `static read(l) { return l.join(); }` and `static has(l) { return l.includes("a"); }` in another file, and `x` standing for the list:

- `o.push(Lists.read(Post.x));`, and the same through `const s = Lists.read(Post.x); o.push(s);`
- `for (const n of names) if (Lists.has(Post.x, n)) names.push(n);`

An imported plain `read` does the same in the first form. The type is wider than needed, never too narrow. `value-flow.ts` already tells a computed value from the list inside one file. Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

## Acceptance criteria

- These forms leave the column `TimeWithZone` in `trails-tsc` and the editor plugin, for a static method and for a plain function.
- A function that returns the list itself, whose result is then changed, still types the column `TimeWithZone | Time`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
