---
title: "Views and openapi builds discover models from the program's roots, not only app/"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#10976
claim: "2026-12-01T18:26:41Z"
assignee: "record-constructor-typed-as-own-class"
blocked-by: null
closed-reason: null
---

## Context

`packages/trails-tsc/lib/models-plugins.ts` `modelsPlugins(appRoot)` (trails#10960)
reads sources under `<appRoot>/app` only, while the editor plugin
(`activerecord-cli/lib/ts-plugin.ts`) reads every root of the tsserver project. A
model outside `app/` (an engine's `app/models`, `lib/`) is virtualized in the editor
but not in `buildViews` / `buildOpenapi`.

## Acceptance criteria

- [ ] The views and openapi builds read the model candidates from the program's
      root files (the app's tsconfig `fileNames`, as `buildOpenapi` already parses),
      so builds and editor use the same set.
- [ ] A fixture with a model outside `app/` shows its schema columns in the OpenAPI
      component.
