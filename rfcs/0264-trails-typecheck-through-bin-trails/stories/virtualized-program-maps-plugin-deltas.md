---
title: "virtualized-program-maps-plugin-deltas"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10976
claim: "2026-12-01T18:26:41Z"
assignee: "record-constructor-typed-as-own-class"
blocked-by: null
closed-reason: null
---

## Context

`packages/tsc-core/lib/program.ts` `createVirtualizedProgram` (trails#10960) checks each
file a `TscPlugin` virtualizes as the plugin's output, but drops the plugin's
`VirtualizeOutput.deltas`. So a diagnostic in a virtualized model file, raised by
`buildViews` (`emitViews`, `packages/trails-tsc/lib/build-views.ts`) or by
`buildOpenapi`'s unresolved-alias check (`plugins/openapi.ts` `generateSchemas`), is
positioned at the virtualized line. `tsc-core/lib/remap.ts` `remapLine` and
`host.ts` `getDeltasForFile` already map deltas for the solution builder.

## Acceptance criteria

- [ ] `createVirtualizedProgram` keeps each file's deltas and the views/openapi
      builds report model-file diagnostics at the source line, via `remapLine`.
- [ ] A test with a model whose virtualization inserts lines shows a diagnostic
      below the insertion reported at its source line.
- [ ] The `@noRailsEquivalent CONVERGEABLE` receipt on `createVirtualizedProgram`
      becomes `PERMANENT`.
