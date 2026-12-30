---
title: "Move lint-calls.ts to the TS 7 API"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/lint-calls.ts` (510 lines) creates a TypeScript 5 program per package at line 84 and never asks for its type checker: it only walks the source files. It exchanges no nodes with another file, so it can move alone.

`port-parity-checker-programs-to-ts7-api` measured the TypeScript 7 API as fast enough for this kind of work: RFC 0125, § "Speed of the parity type-checker tools".

Because no checker is used, `parseSource` in `packages/parity/lib/parse-source.ts` may be all it needs. `analyzeTsCalls` reads only files under the package's own directory, which `walkTsFilesSync` already lists.

## Acceptance criteria

- [ ] `lint-calls.ts` imports nothing from `typescript-5`.
- [ ] Its output is byte-identical before and after on `main`.
- [ ] The PR body has the median of three runs, before and after.
