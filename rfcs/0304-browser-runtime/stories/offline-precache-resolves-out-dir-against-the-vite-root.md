---
title: "Offline precache resolves build.outDir against the Vite root"
status: draft
updated: 2026-12-23
rfc: "0304-browser-runtime"
cluster: null
packages: []
deps: []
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

`pnpm -C examples/browser-sqlite build` (`vite build web`) fails at the end of the build:

    [offline-precache] ENOENT: no such file or directory, scandir 'dist'
        at async Object.writeBundle (packages/browser-runtime/vite.ts:241)

`offlinePrecache` in `packages/browser-runtime/vite.ts` keeps `config.build.outDir` from `configResolved` and passes it to `readdir`. Vite resolves `build.outDir` against `config.root`, not the working directory. Here the root is `web`, so the output is in `web/dist` while the plugin reads `dist` in the package directory. The playground build passes an absolute `--outDir` (`packages/website/package.json`, `playground:build`), so it is not affected.

It fails the same way on vite 6.4.6 (main before trails#11760) and on vite 8.4.5. CI does not see it: `.github/workflows/playground.yml:134` runs the example's `smoke` script, never its `build`.

## Acceptance criteria

- `offlinePrecache` resolves `config.build.outDir` against `config.root`; an absolute `outDir` keeps working.
- `pnpm -C examples/browser-sqlite build` exits 0, and `web/dist/sw.js` holds a precache list in place of `self.__PRECACHE__`.
- A CI step or a test builds with a relative `outDir` and a `root` other than the working directory, and fails on the current code.
