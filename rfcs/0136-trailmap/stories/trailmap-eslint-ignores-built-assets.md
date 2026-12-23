---
title: "trailmap's lint ignores Vite's built assets"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

**Repo:** trailmap. `eslint.config.mjs` has no `ignores`, so `pnpm lint` also walks `public/vite-test/assets/`, which a test run empties and rebuilds (`test/global-setup.ts`, `ViteAssets.instance().builder().build()`).

Linting while tests run can crash, as it did on 2026-12-22 during trailmap#289:

```text
Error: ENOENT: no such file or directory, open '…/public/vite-test/assets/release-live-BqX7w9gX.js'
```

The same command passed when run alone. CI lints in its own job, so this only hits local runs and agents that run checks together.

## Acceptance criteria

- ESLint ignores Vite's build output directories under `public/`.
- No file outside them stops being linted: `eslint --debug` or `--print-config` on one file in `app/` and one in `test/` shows it.
