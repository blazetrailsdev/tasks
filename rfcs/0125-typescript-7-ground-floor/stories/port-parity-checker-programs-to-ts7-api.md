---
title: "Measure moving the parity type-checker tools to the TS 7 API"
status: in-progress
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["parity", "scripts"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12085
claim: "2026-12-30T19:43:14Z"
assignee: "port-parity-checker-programs-to-ts7-api"
blocked-by: null
closed-reason: null
---

## Context

Five files in the parity tooling and `scripts/` create a TypeScript 5 program through the `typescript-5` alias:

- `packages/parity/lib/api-compare/extract-ts-api.ts` (10,972 lines), which feeds every `parity:api*` gate
- `packages/parity/lib/api-compare/lint-deps.ts`
- `packages/parity/lib/api-compare/lint-calls.ts`
- `packages/parity/lib/api-compare/consulted-declarations.ts`
- `scripts/package-size/consumer-types.ts`

TypeScript 7.1.2 has a public `createProgram` and type checker in `typescript/sync`, so no API is missing (RFC 0125, § "Re-check on TypeScript 7.1.2"). What is unproven is speed and identical output. The checker runs in another process, so each query is a request unless it is batched.

`extract-ts-api.ts` cannot move alone. It exchanges nodes with `callable-class.ts`, `guarded-assignment.ts`, `consulted-declarations.ts`, `lint-deps.ts` and `lint-detached-jsdoc-tags.ts`, and `class-paths.ts` and `constant-table.ts` use the first two. Those eight files move together or not at all.

So this story ports the one small file and measures the rest. It does not port `extract-ts-api.ts`.

## Acceptance criteria

- [ ] `scripts/package-size/consumer-types.ts` is ported. Its output is byte-identical, and the PR body has its time before and after.
- [ ] The checker queries that `extract-ts-api.ts --package activerecord` makes are counted by method, then replayed on the 7.x API with batching. Program creation and parsing are timed too. `activerecord` is the package to use because it is the largest.
- [ ] The result decides the rest. It is worth porting if the 7.x total is at most 1.5 times the TypeScript 5 time for the same work, as the median of three runs. Both numbers go in RFC 0125 § "Re-check on TypeScript 7.1.2".
- [ ] If it is worth porting, stories are filed for the eight files above and for `lint-calls.ts`, each requiring byte-identical output. If it is not, the RFC records that these files stay on 5.9.3 and why.
