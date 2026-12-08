---
title: "Playground smoke passes on Firefox, which joins the CI matrix"
status: in-progress
updated: 2026-12-08
rfc: "0270-browser-app-images"
cluster: null
packages: [browser-runtime, website]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11268
claim: "2026-12-08T18:24:29Z"
assignee: "error-page-template-line-on-webkit"
blocked-by: null
closed-reason: null
---

## Context

Adding `firefox` to `.github/workflows/playground.yml`'s smoke matrix (tried on trails#11255, run 48057931477) failed after the `generate model Tag` step: the next boot logged `Boot failed: TypeError: error loading dynamically imported module: http://localhost:4179/rt/<tab>/21/vfs/config/environment.ts`, and `smoke.mjs:576` timed out waiting for `#status` "Running". Chromium and WebKit pass the same step. The runtime imports the app's modules from the per-session `vfs/` URL (`packages/browser-runtime/lib/main.ts`).

## Acceptance criteria

- [ ] Find why Firefox fails the dynamic import of `config/environment.ts` after a generator writes files, and fix it.
- [ ] `firefox` is in the Playground smoke matrix and passes, including the error page's "where line #1 raised" assertions.
