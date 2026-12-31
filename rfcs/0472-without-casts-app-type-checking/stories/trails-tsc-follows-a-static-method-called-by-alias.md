---
title: "trails-tsc follows a static method called by alias"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12098
claim: "2026-12-31T00:29:59Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

Two calls of another file's static method are read wrongly when `trails-tsc` and the editor plugin look for changes to a model's `skipTimeZoneConversionForAttributes` (`x` below). Rails reads the list at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`). Both were listed as known limits of trails#12081.

- A method reached by an alias or a string key is not followed, so the column stays `TimeWithZone`: `const c = Lists.clear; c(Post);`, `const { clear } = Lists; clear(Post);`, `Lists["clear"](Post);`. `calledStatics` and `argumentsTo` (`packages/activerecord-cli/lib/type-virtualization/module-links.ts`) accept only a property access.
- `Base.run(Post)`, where `run` calls `this.hook` and only a subclass's `hook` writes the list, flags `Post` although `Base`'s own `hook` does not write it. `isCallTo` in the same file matches any class related by inheritance, not the receiver of the call.

## Acceptance criteria

- The three alias and string-key forms type the column `TimeWithZone | Time` in both tools, for a model and for a list passed to the method.
- `Base.run(Post)` leaves the column `TimeWithZone`, and `Sub.run(Post)` types it `TimeWithZone | Time`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
