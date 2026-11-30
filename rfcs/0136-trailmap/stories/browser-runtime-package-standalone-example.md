---
title: "Extract the browser runtime into @blazetrails/browser-runtime; examples/browser-sqlite owns the blog and depends on no website code"
status: in-progress
updated: 2026-11-30
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#10927
claim: "2026-11-30T00:04:32Z"
assignee: "activestorage-root-import-before-engine-memoizes-unprefixed-blob-table"
blocked-by: null
closed-reason: null
---

## Context

`examples/browser-sqlite` (trails#10902) imports the runtime and Vite config from `@blazetrails/website/playground/*` and reads its app from the website's `templates/blog`. Examples must stand on their own. A working implementation is on branch `browser-runtime-package` (commit 6fb3b227f5): rebase it onto main and open it as a PR.

## Acceptance criteria

- New package `packages/browser-runtime` (`@blazetrails/browser-runtime`) holds the runtime (`src/`, moved from `website/playground/src/runtime` plus `shims`), `public/sw.js` and `public/expo-sqlite.js`, served and emitted by a `runtimeAssets()` Vite plugin, and `vite.ts` exporting `runtimeConfig(from)`.
- The type-check-url and declarations plugins stay in the playground's `vite.config.ts`.
- The blog moves from `website/playground/templates/blog` to the root of `examples/browser-sqlite` (`app/`, `config/`, `db/`). The example's boot shell lives in `web/`. The playground's Blog example globs it from there.
- The example depends only on `@blazetrails/*` framework packages, with no dependency on `@blazetrails/website`.
- `packages/browser-runtime` lints clean under no-freeform-comments, with no row added to the only-shrink exclusion list. Service-worker globals are granted in `eslint.config.mjs`.
- The playground smoke (dev and DIST) and the example smoke pass.
