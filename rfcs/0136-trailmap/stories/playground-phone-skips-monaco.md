---
title: "Phones never download Monaco: lazy-load the editor above 860px and keep assets/editor* out of the service worker's precache"
status: in-progress
updated: 2026-11-30
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#10927
claim: "2026-11-30T00:04:32Z"
assignee: "activestorage-root-import-before-engine-memoizes-unprefixed-blob-table"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/src/host/main.ts` imports Monaco statically, so a phone downloads it although CSS hides the editor below 860px. Also, the service worker's `sw:precache` caches every built file, Monaco included. This is implemented on branch `browser-runtime-package` (commit 6fb3b227f5), alongside `browser-runtime-package-standalone-example`.

## Acceptance criteria

- `main.ts` holds the editor as `Editor | null`, and `loadEditor()` dynamically imports `./editor.ts` only while `matchMedia("(min-width: 861px)")` matches, re-checking on `change`.
- Any chunk containing `/monaco-editor/` is named `assets/editor-*` through `output.chunkFileNames`. Do not use `manualChunks`: it pulled modules shared with the type-check worker into the Monaco chunk, and the worker then failed with `window is not defined`.
- `sw:precache` carries `except: ["assets/editor"]` on narrow screens, and `sw.js` filters out those prefixes.
- Smoke: a fresh 390px context boots the app with no `monaco` request. In DIST mode on chromium, the phone's precache holds no `/assets/editor*` file.
