---
title: "The editor plugin agrees with trails-tsc on attributes assigned from a package"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12113
claim: "2026-12-31T11:59:51Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

The editor plugin cannot read a package's `.d.ts`, so `declares` in `packages/activerecord-cli/lib/type-virtualization/import-extends-walker.ts` guesses that `Object.assign(Post, attrs)` may write `skipTimeZoneConversionForAttributes` when `attrs` comes from a package (trails#12068). `trails-tsc` checks the declared type instead. The guess takes a tsconfig alias spelled like a package name (`@app/opts`) for a package, because the plugin does not read `paths`: after `import { opts } from "@app/opts"; Object.assign(Post, opts);` the column is `TimeWithZone | Time` in the editor even when the aliased file declares no list, and `TimeWithZone` in `trails-tsc`.

The other half of this story, attributes assigned in a loop or through a parameter, ships in trails#12098. The alias half was written and reviewed there, then taken out to stay under the line limit. Commit `f895c3a725` of that PR has the working code: `Paths`, `aliased` and the `paths` argument of `parentsOf` and `collectImportedBaseDescendants` in `import-extends-walker.ts`, `aliases` in `packages/activerecord-cli/lib/ts-plugin.ts`, and two "aliased attributes" cases with a `paths` entry in the test's tsconfig.

Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

## Acceptance criteria

- An import through a tsconfig `paths` alias is read from the file it names, and flags nothing when that file declares no list.
- An aliased file that declares the list types the column `TimeWithZone | Time` in both tools.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
