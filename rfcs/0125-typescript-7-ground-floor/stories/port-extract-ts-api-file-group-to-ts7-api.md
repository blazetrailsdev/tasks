---
title: "Move extract-ts-api.ts and the seven files it shares nodes with to the TS 7 API"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["parity"]
deps:
  - choose-extraction-cache-key-for-ts7-checker
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`port-parity-checker-programs-to-ts7-api` measured this port as worth doing: for `activerecord`, the TypeScript 7 API needs less time than TypeScript 5 for the same program, walk and 91,313 checker queries. The numbers are in RFC 0125, § "Speed of the parity type-checker tools".

These eight files in `packages/parity/lib/api-compare/` exchange nodes, so they move together:

- `extract-ts-api.ts` (10,972 lines)
- `callable-class.ts`, `guarded-assignment.ts`, `consulted-declarations.ts`
- `lint-deps.ts`, `lint-detached-jsdoc-tags.ts`
- `class-paths.ts`, `constant-table.ts`

Eight tests in `packages/parity/test/api-compare/` build TypeScript 5 nodes or programs for them and move too: `callable-class`, `compare-inlined-from`, `compare-module-singleton`, `extract-ts-api`, `extra-surface`, `guarded-assignment`, `jsdoc-tag-line` and `lint-deps`.

Found while measuring and while porting the smaller tools:

- `checker.getExportsOfModule` returns the same names in a different order for 87 of `activerecord`'s 391 files. `extractFromProgram` (line 2040) loops over it, so sort by declaration position or the output changes.
- Sending one request per query is fast enough, so the code can keep its shape. Batching is optional.
- `Symbol#valueDeclaration` is a handle: call `.resolve()` to get the node.
- `questionToken` on a member is `postfixToken`. `isMethodSignature` is `isMethodSignatureDeclaration`, and `isPropertySignature` is `isPropertySignatureDeclaration`.
- An array binding hole is a `BindingElement` with no `name`, not an `OmittedExpression`.
- `getNameOfDeclaration` answers the expression of an `export default x`, where TypeScript 5's `.name` was undefined.
- `packages/parity/lib/parse-source.ts` has `tsApi()` and `parseSource()`.

## Acceptance criteria

- [ ] The eight files and eight tests import nothing from `typescript-5`.
- [ ] `ts-api.json` and `call-skeletons.json` are byte-identical before and after on `main`, with `API_COMPARE_FORCE=1`.
- [ ] `lint-deps.ts` and `lint-detached-jsdoc-tags.ts` print the same output before and after.
- [ ] The PR body has the median of three runs of `extract-ts-api.ts --package activerecord`, before and after, with `API_COMPARE_FORCE=1`.
