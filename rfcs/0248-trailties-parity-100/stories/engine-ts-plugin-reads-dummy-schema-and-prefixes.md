---
title: "engine-ts-plugin-reads-dummy-schema-and-prefixes"
status: claimed
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps:
  - ts-plugin-types-fixture-accessors
  - trails-tsc-ts-plugin-discards-remapped-service
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-23T00:25:01Z"
assignee: "app-package-entries-include-asset-pipeline-entry"
blocked-by: null
closed-reason: null
---

## Context

trails#11679 passes `tableNamePrefixes` and the dummy app's `db/schema.ts` only to `trails build`'s
final type check (`packages/trailties/lib/commands/build.ts` `typecheck`). The models plugin that
the editor runs (`packages/activerecord-cli/lib/ts-plugin.ts`, `createArModelsPlugin` ~l.132) gets
no prefixes. The generated plugin `tsconfig.json`
(`packages/trailties/lib/generators/trails/plugin/templates/tsconfig.json.tt`) names no `schema`,
so the plugin falls back to a `db/schema.ts` that a plugin root does not have (it lives in
`test/dummy/db/schema.ts`). In the editor, a generated engine's models have no attributes and show
errors that `bin/trails build` does not.

## Acceptance criteria

- Editor diagnostics (the ts-plugin) on a scaffold in a generated `--mountable` plugin match
  `bin/trails build`: the dummy's schema and the isolated namespace's table prefix both apply.
- A test drives the ts-plugin against a generated plugin.
