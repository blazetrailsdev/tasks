---
title: "Measure and start moving the parity type-checker tools to the TS 7 API"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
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

## Acceptance criteria

- [ ] `scripts/package-size/consumer-types.ts`, the smallest, is ported first, with its time before and after.
- [ ] A measured prototype of `extract-ts-api.ts` on one package says whether the rest is worth porting. The number goes in RFC 0125.
- [ ] If it is, the other files are filed as one story each. If it is not, the reason is recorded in RFC 0125 § "Re-check on TypeScript 7.1.2".
- [ ] The output of each ported tool is byte-identical before and after.
