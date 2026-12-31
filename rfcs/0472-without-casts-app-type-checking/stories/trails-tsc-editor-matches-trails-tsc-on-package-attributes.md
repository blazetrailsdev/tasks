---
title: "The editor plugin agrees with trails-tsc on attributes assigned from a package"
status: claimed
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-31T00:29:59Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

The editor plugin cannot read a package's `.d.ts`, so `declares` in `packages/activerecord-cli/lib/type-virtualization/import-extends-walker.ts` guesses that `Object.assign(Post, attrs)` may write `skipTimeZoneConversionForAttributes` when `attrs` comes from a package (trails#12068). `trails-tsc` checks the declared type instead. The guess differs from it in two ways. In both, `Post` is a model and `attrs` declares the list:

- It misses a target that is not itself a model, a variable initialized to one, or a variable typed `typeof Post`: `for (const m of [Post]) Object.assign(m, attrs)`, and `function f(k) { Object.assign(k, attrs); } f(Post);`. The column is `TimeWithZone | Time` in `trails-tsc` and `TimeWithZone` in the editor.
- It takes a tsconfig alias spelled like a package name (`@app/opts`) for a package, because the plugin does not read `paths`. The column is `TimeWithZone | Time` in the editor even when the aliased file declares no list.

Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

## Acceptance criteria

- Both writes in the first point type the column `TimeWithZone | Time` in the editor plugin.
- An import through a tsconfig `paths` alias is read from the file it names, and flags nothing when that file declares no list.
- Package attributes assigned to a plain object, or to a parameter no model reaches, still flag nothing.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
