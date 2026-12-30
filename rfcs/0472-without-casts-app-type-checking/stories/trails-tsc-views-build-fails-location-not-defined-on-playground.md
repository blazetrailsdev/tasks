---
title: "trails-tsc-views build fails with 'location is not defined' on the bookshelf playground app"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12050
claim: "2026-12-30T00:22:14Z"
assignee: "abstract-class-model-compiles-under-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

Found while working on trails#11206. From `packages/website/playground/templates/bookshelf`, after a full `pnpm build`:

    node ../../../../trails-tsc/bin/trails-tsc-views.js build --cwd .

exits with `trails-tsc-views: location is not defined`, and no `.trails/views` output is written. `packages/trails-tsc/lib/*.ts` has no `location` reference, so the read comes from a module the build imports (likely the playground's browser-runtime config, `config/application.ts`, which runs under Node here).

## Acceptance criteria

- `trails-tsc-views build --cwd packages/website/playground/templates/bookshelf` compiles the bookshelf views without error, or fails with a message naming the browser-only module it cannot load.
- A test in `packages/trails-tsc/test/build-views.test.ts` covers an app whose config touches a browser-only global.
