---
title: "port-parity-parsers-to-ts7-api"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0125 kept the parity tooling and `scripts/` on the `typescript-5` alias because TypeScript 7 could not parse a file from text. TypeScript 7.1 can: `API.createSourceFile(fileName, text)` in `typescript/sync` returns a lease whose `sourceFile` is the AST, with no project (run on 7.1.2, 2026-12-30).

32 files under `packages/parity/lib`, `packages/app-parity/lib` and `scripts` import `typescript-5` and create no program or type checker. The largest are `packages/parity/lib/api-compare/class-paths.ts` (2,309 lines), `packages/app-parity/lib/test-compare/extract-ts-core.ts` (1,847) and `packages/parity/lib/api-compare/build.ts` (1,094). Some take nodes from a caller that does have a checker, such as `extract-ts-api.ts`. Those move with `port-parity-checker-programs-to-ts7-api`, because nodes of the two versions do not mix.

## Acceptance criteria

- [ ] Every parse-only file in those three trees that shares no nodes with a checker program uses the 7.1 API. If that is more than one PR, ship the part that fits and file the rest.
- [ ] The output of each ported gate is byte-identical before and after on `main`.
- [ ] The run time of each ported gate is recorded before and after, and none is slower by more than 20%.
