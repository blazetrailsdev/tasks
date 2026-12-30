---
title: "Drop the TypeScript 5.9.3 pin for SvelteKit and Expo"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["scripts", "website"]
deps:
  - typescript-7-1-final-pin
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`TS5_PEER_CONSUMERS` in `.pnpmfile.cjs` pins `@sveltejs/kit` and `@expo/require-utils` to TypeScript 5.9.3. Neither needs it any more:

- `@sveltejs/kit` 3.7.0 takes `^6.0.0 || ^7.1.0` and has a TypeScript 7 backend, `src/core/sync/typescript/ts7.js`.
- `@expo/require-utils` 58.0.6 takes `^7.0.0`, and `build/typescript.js` uses `typescript/sync` when the old API is missing.

`recheck-ts7-api-surface` ran both on 2026-12-30 in scratch projects with only `typescript@7.1.2` installed. `svelte-kit sync` generated the route types, and `loadModuleSync` loaded an `app.config.ts`.

This waits for `typescript-7-1-final-pin`: `^7.1.0` does not match the `7.1.1-rc` that trails pins today.

## Acceptance criteria

- [ ] `TS5_PEER_CONSUMERS` and its branch are gone from `.pnpmfile.cjs`, and `pnpm why typescript` shows both packages on 7.x.
- [ ] `svelte-kit sync`, the website build and `examples/react-native-notes`'s typecheck pass.
- [ ] `pnpm peers check` is clean.
