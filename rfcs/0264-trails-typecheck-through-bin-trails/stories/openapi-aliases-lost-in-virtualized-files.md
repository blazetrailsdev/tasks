---
title: "trails-tsc openapi: body aliases are lost in files the models plugin virtualizes"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: ["trails-tsc", "tsc-core"]
deps: []
deps-rfc: []
est-loc: 80
priority: 0
pr: trails#10994
claim: "2026-12-02T00:31:03Z"
assignee: "openapi-aliases-lost-in-virtualized-files"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc-views openapi` on `0.1.0-alpha0.5` drops the schema of every JSON
body whose file the models plugin virtualizes. Found bumping trailmap to
alpha0.5 (trailmap#231): the `typecheck` job's `openapi --check` fails, and the
regenerated `tmp/openapi.json` loses about 1150 lines. 30 operations turn from
a full inline schema into `"application/json": {}`, each with a warning such as

```text
trails-tsc-views: StoriesController#show: json body type cannot be named ({ error: string; })
```

`{ error: string; }` is a plain literal type. alpha0.4 emitted it inline.

## Root cause

`generateSchemas` (packages/trails-tsc/lib/plugins/openapi.ts) appends one
`export type TrailsOpenapiN = ...;` alias per body to the declaring file. It
injects that text by overriding only `host.getSourceFile`, then hands the host
to `createVirtualizedProgram` together with the models plugins.

`createVirtualizedProgram` (packages/tsc-core/lib/program.ts) wraps
`getSourceFile` itself. For a file a plugin claims, it calls
`base.readFile(fileName)`, which is the untouched file on disk, virtualizes
that, and builds the `SourceFile` from the result. `base.getSourceFile`, the
only place the aliases live, is called only when no plugin virtualizes the
file.

So in any file the `ar-models` plugin rewrites, the aliases never reach the
program, `schemas[alias]` is `undefined`, and the body is reported as
unnameable. In trailmap the plugin rewrites every controller (it appends
`export interface StoriesController { constructor: typeof StoriesController; }`),
so every inline body is lost. Bodies that resolve to a named component in a
file the plugin leaves alone still work, which is why the document is not
empty.

Reproduced outside the CLI: build the host as `generateSchemas` does for
`app/controllers/stories-controller.ts` with one alias appended, pass it to
`createVirtualizedProgram` with `modelsPlugins(...)`; the resulting source
file's text does not contain `TrailsOpenapi0`. Still present on trails `main`
(checked 2026-12-01: `openapi.ts` overrides only `getSourceFile`,
`program.ts` reads `base.readFile`).

## Acceptance criteria

- `generateSchemas` injects its aliases where the virtualizer reads them (the
  host's `readFile`, or the aliases are appended after virtualization), so an
  alias survives in a file a plugin virtualizes.
- A test in `packages/trails-tsc` runs `openapiDocument` over a fixture whose
  controller is virtualized by the models plugin and renders an inline object
  literal (`{ error: string }`), a non-exported interface, and a permitted
  request body. Each gets a schema, and no "cannot be named" warning is
  emitted. The test fails on `main` today.
- The existing openapi snapshot is unchanged.
- After the next alpha, trailmap's `tmp/openapi.json` regenerates with no
  operation losing its schema relative to the alpha0.4 document.
