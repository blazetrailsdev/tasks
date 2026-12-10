---
title: "The editor plugin and the virtualize dump read the constant table"
status: in-progress
updated: 2026-12-10
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: typed-index
packages: ["activerecord-cli"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11322
claim: "2026-12-10T13:51:57Z"
assignee: "editor-and-virtualize-dump-read-the-constant-table"
blocked-by: null
closed-reason: null
---

## Context

trails#11319 (`association-targets-resolve-through-the-constant-table`) taught
the tsc path to resolve association targets through the generated
`ConstantTable` (`packages/activerecord-cli/lib/type-virtualization/constant-table.ts`,
fed by `collectBaseDescendants` in `transitive-extends-walker.ts` and passed as
`constantTable` to `createArModelsPlugin` in `tsc-wrapper/ar-program.ts`).

Two callers still pass no table, so they show the class-name registry's
answer, which is the drift that story set out to remove:

- the editor's language-service plugin, `appModelsPlugin` in
  `packages/activerecord-cli/lib/ts-plugin.ts:84-110`, built from
  `collectImportedBaseDescendants` over a `files` map on the TS 5 API;
- the `--virtualize` dump, `packages/activerecord-cli/lib/tsc-wrapper/cli.ts:343-362`.

## Acceptance criteria

- [ ] `appModelsPlugin` reads `.trails/autoload/*/constants.generated.d.ts`
      from its file set and passes the rows as `constantTable`, so the editor
      types `Admin::Post#comments` as `Admin::Comment` where the tsc build does.
- [ ] The `--virtualize` dump passes the same table.
- [ ] A test asserts the editor plugin and the tsc path give the same target for
      the fixture in `test/type-virtualization/constant-table.trails.test.ts`.
