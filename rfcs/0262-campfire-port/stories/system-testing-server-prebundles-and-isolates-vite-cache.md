---
title: "system-testing-server-prebundles-and-isolates-vite-cache"
status: in-progress
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11441
claim: "2026-12-14T18:56:04Z"
assignee: "electron-writebook-serves-assets-through-vite"
blocked-by: null
closed-reason: null
---

## Context

`SystemTesting::Server#setServer` (`packages/actionpack/lib/action-dispatch/system-testing/server.ts:44-80`) starts one Vite dev server per Vitest worker with `vite.config` as given. Two defaults bite any dummy app that serves JavaScript (trails#11266, `packages/lexxy/test/application-system-test-case.ts`):

- Vite's dependency scan starts from HTML files. A Rack-served dummy has none, so on a cold cache the first page load discovers the packages, re-bundles and reloads the page mid-test ("optimized dependencies changed. reloading"). In CI that reload dropped an in-flight upload.
- Every worker writes the same `node_modules/.vite` cache directory, so concurrent workers rewrite one another's bundles.

The lexxy harness sets `vite.config.optimizeDeps = { entries: ["app/javascript/*.js"] }` and a per-worker `cacheDir` keyed by `VITEST_POOL_ID`. turbo's and actiontext's system-test harnesses have the same exposure.

## Acceptance criteria

- `Server` gives each worker its own cache directory and pre-bundles from the app's JavaScript entry points by default (or the harnesses share one helper for it), so no harness sets these by hand.
- The two lines are removed from `packages/lexxy/test/application-system-test-case.ts`, and `pnpm vitest run --project system` from a deleted `node_modules/.vite` logs no "optimized dependencies changed. reloading".
