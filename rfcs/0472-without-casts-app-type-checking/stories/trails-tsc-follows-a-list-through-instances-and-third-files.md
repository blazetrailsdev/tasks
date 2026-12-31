---
title: "trails-tsc-follows-a-list-through-instances-and-third-files"
status: draft
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin still miss some writes to a model's `skipTimeZoneConversionForAttributes` (`x` below), so the column stays `TimeWithZone` although the list changes at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`). Found by probing trails#12098; `main` missed all of them before it too. The probes ran the editor-side walker only: confirm each in `trails-tsc` first.

- An instance method of another file's class: `import { I } from "./f.js"; new I(Post.x).go();`, where the constructor stores its argument (`this.l = l`) and `go` calls `this.l.push(1)`.
- A constructor parameter property: `new Svc(Post).run();`, with `constructor(private k: any) {}` and `run() { this.k.x = []; }`.
- A list one file stores and a third file changes: `keeps(Post.x)` in one file and `keptList().push(1)` in another; also `setReg(Post.x)` in one and `reg.push(1)` in another, `reg` being an exported `let`.

`nodesFrom`, `reachedBy` and `calledStatics` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts` choose which code of other files the flow reads. They follow static methods and constructors but not instance methods, and callers and callees of the starting file but not other users of the storing file. `flowOver` in `value-flow.ts` follows the values.

## Acceptance criteria

- Each form above types the column `TimeWithZone | Time` in both tools, and leaves a model that is not passed at `TimeWithZone`.
- An instance method or a third file that only reads the list leaves the column `TimeWithZone`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
