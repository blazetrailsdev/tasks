---
title: "An app's tsc passes over trails' published declarations without skipLibCheck"
status: in-progress
updated: 2026-12-07
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11211
claim: "2026-12-07T00:24:18Z"
assignee: "example-app-typecheck-without-skiplibcheck"
blocked-by: null
closed-reason: null
---

## Context

The playground checker now reports 0 problems for both example apps, but it runs with `skipLibCheck: true`. `examples/browser-sqlite`'s own `pnpm typecheck` (plain `tsc` over the built `dist/*.d.ts`) still fails in the framework declarations:

- `Cannot find namespace 'Temporal'` in activemodel `type/date.d.ts`, `type/time.d.ts`, activerecord `base.d.ts`, actionpack `cookies.d.ts`, and others. The example's tsconfig has no `esnext.temporal` lib.
- `activerecord/dist/associations/collection-proxy.d.ts`: `CollectionProxy<T>` wrongly extends `Relation<T>`. `execQueries` is protected there but public on Relation. Its `delete` and `destroy` (`...records`) are not assignable to Relation's `delete(idOrArray)` / `destroy(id)`.

## Acceptance criteria

- `tsc --noEmit` over an app that imports `@blazetrails/activerecord` and `actionpack` (the example) passes without `skipLibCheck`, or the example's tsconfig names the lib the declarations need.
- The CollectionProxy/Relation declaration conflict is resolved in the source, not by a cast.
