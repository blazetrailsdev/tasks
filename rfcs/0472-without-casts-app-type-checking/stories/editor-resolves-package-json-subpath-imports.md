---
title: "editor-resolves-package-json-subpath-imports"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12176
claim: "2027-01-01T16:51:44Z"
assignee: "a-broadcast-partial-gets-its-record-as-a-typed-local"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin type a time column `TimeWithZone | Time` once a write may change its model's `skipTimeZoneConversionForAttributes`, which `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88` reads. The editor plugin resolves only relative specifiers and tsconfig `paths` (`locate` and `aliased`, `packages/activerecord-cli/lib/type-virtualization/import-extends-walker.ts:144-166`). It does not resolve a `package.json` `"imports"` specifier, so the two tools disagree.

With `"imports": { "#config/*.js": "./config/*.ts" }`, `export const r = new Resets(); r.use(Post);` in `config/time.ts`, and a third file:

    import { app } from "pkg";
    import { r } from "#config/time.js";
    app.use(r);

Post's column is `TimeWithZone | Time` in `trails-tsc` and `TimeWithZone` in the editor. Both tools gave `TimeWithZone | Time` before trails#12150, so this is a regression in the editor. `import * as t from "#config/time.js"; app.use(t)` and a class that keeps a static list behave the same way. `usesOf` in `module-links.ts` never sees the import.

## Acceptance criteria

- [ ] The editor plugin resolves a `#` specifier through the nearest `package.json` `"imports"`, or counts an import it cannot resolve as taking the module.
- [ ] Each form above gives `TimeWithZone | Time` for Post and leaves User exact in both tools, with a case in `transitive-extends-walker.trails.test.ts` that fails without the fix.
