---
title: "trails-tsc-follows-an-inherited-static-method"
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

`trails-tsc` and the editor plugin follow a `skipTimeZoneConversionForAttributes` list passed to a static method (trails#12068), but they look only at the class's own members. `calledStatic` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts` searches `cls.members` and never the superclass.

Both of these leave the column `TimeWithZone` in both tools, although the list is changed:

- `class Lists { static add(l) { l.push("a"); } } class Sub extends Lists {}`, then `Sub.add(Post.skipTimeZoneConversionForAttributes)` in another file.
- `static up(l) { super.add(l); }` on the subclass, called the same way.

The same-file form misses the write too. Ruby finds a singleton method through the superclass, so `Sub.add` runs `Lists.add`. Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

## Acceptance criteria

- An inherited static method that changes the list types the column `TimeWithZone | Time` in `trails-tsc` and the editor plugin, for a superclass in the same file and in another file.
- `super.add(l)` in a static method does the same.
- An inherited static method that only reads the list changes no column.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
