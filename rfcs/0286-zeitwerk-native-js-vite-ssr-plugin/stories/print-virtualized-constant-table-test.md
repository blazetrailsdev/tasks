---
title: "Test the --print-virtualized dump's constant-table targets"
status: in-progress
updated: 2026-12-11
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11350
claim: "2026-12-11T14:43:43Z"
assignee: "autoload-table-fallback-logs-and-unconsulted-table-raises"
blocked-by: null
closed-reason: null
---

## Context

trails#11322 made `--print-virtualized` (`packages/activerecord-cli/lib/tsc-wrapper/cli.ts`, `handlePrintVirtualized`) pass the generated constant table through `constantTableAssociationTargets` (`lib/tsc-wrapper/ar-models-plugin.ts`). No test covers the dump's table arm; review noted criterion 2 was verified by reading only.

## Acceptance criteria

- [ ] A test in `packages/activerecord-cli/test/tsc-wrapper/cli.test.ts` runs `--print-virtualized` on the `constant-table.trails.test.ts` fixture app (with a `.trails/autoload/main/constants.generated.d.ts`) and asserts `Admin::Post#comments` is typed `import("./comment.js").Comment`.
