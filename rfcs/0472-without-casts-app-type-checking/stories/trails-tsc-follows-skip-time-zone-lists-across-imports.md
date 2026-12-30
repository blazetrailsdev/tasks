---
title: "trails-tsc and the editor follow skipTimeZoneConversionForAttributes lists and models across imports"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: trails#12063
claim: "2026-12-30T04:45:46Z"
assignee: "trails-tsc-follows-skip-time-zone-lists-across-imports"
blocked-by: null
closed-reason: null
---

## Context

trails#12049 reads `skipTimeZoneConversionForAttributes` (`x` below) statically. Rails reads the list at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:69,83-88`), and an in-place change reaches every holder of the same array (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/class/attribute.rb:47-50`). Two cases that cross a file boundary still leave a datetime column with the wrong type:

- `readConstant` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:681`) checks the uses of a `const` only in its own file. With `export const LIST = ["a"]; class Post { static x = LIST }` in `post.ts` and `LIST.push("sent_at")` in another file, `sent_at` stays `TimeWithZone` in both tools, though Rails would skip it.
- `collectImportedBaseDescendants` (`packages/activerecord-cli/lib/type-virtualization/import-extends-walker.ts:258`), used by the editor plugin, resolves a write's receiver only when an import names the class itself. With `export const MODELS = [Post]` or `export type K = typeof Post` in one file and `for (const m of MODELS) m.x = []` or `(k: K) => { k.x = []; }` in another, `trails-tsc` can flag `Post` through the checker and the editor does not, so the two disagree.

Converged shape: a list or a model imported from another file of the program gives the same type as one declared in the same file.

## Acceptance criteria

- An exported `const` list that another file of the program changes in place types the model's datetime columns as `TimeWithZone | Time` in `trails-tsc` and the editor plugin. One that other files only read keeps its literal.
- A write through an imported array of models or an imported `typeof Post` alias flags `Post` in the editor plugin, as in `trails-tsc`.
- Each case is covered in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`, whose `readers` helper compares both tools.
