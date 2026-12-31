---
title: "trails-tsc follows a model reached through a module held in an any local"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12098
claim: "2026-12-31T00:29:59Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

A model reached through a local typed `any` that holds another file's module is missed by `trails-tsc` and the editor plugin. With `x` standing for `skipTimeZoneConversionForAttributes`, both of these leave the column `TimeWithZone`:

- `import * as ms from "../app/models/post.js"; function g(m: any) { m.Post.x = []; } g(ms);`
- `let m: any; m = await import("../app/models/post.js"); m.Post.x = [];`

`trails-tsc` finds a receiver's class from its type, which is `any` here. The editor matched `m.Post` by name before trails#12068, which stopped matching a member of an `any` local (`modelKey` in `packages/activerecord-cli/lib/type-virtualization/import-extends-walker.ts`) so that `function f(ms: any) { ms.Post.x = []; }` flags nothing when no module is passed. Telling the two apart needs the value `m` holds: the argument of each call, or the assignment. `value-flow.ts` follows both inside one file.

Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

## Acceptance criteria

- Both writes type the column `TimeWithZone | Time` in both tools.
- `function f(ms: any) { ms.Post.x = []; }`, never called with a module, flags nothing in either tool.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
