---
title: "Port the OpenAPI plugin to the TS 7 API and ts-json-schema-generator 3"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["trails-tsc"]
deps:
  - typescript-7-1-final-pin
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/trails-tsc/lib/plugins/openapi.ts` builds a TypeScript 5 `Program` with `createVirtualizedProgram` and passes it to `ts-json-schema-generator` 2.10.0. So `.pnpmfile.cjs` holds that package on 5.9.3 through `TS5_DEPENDENCY_CONSUMERS`.

`ts-json-schema-generator` 3.0.0 depends on `typescript` `^7.1.2` (`npm view`, 2026-12-30). A 5.x `Program` cannot be passed to it, so the bump and the port are one change.

No API is missing. TypeScript 7.1.2 has a public `createProgram`, type checker and in-memory files (`createFileSystemLayer`). `packages/activerecord-cli/lib/tsc-wrapper/ar-program.ts` `createArTrailsProgram` already builds a virtualized program that way. See RFC 0125, § "Re-check on TypeScript 7.1.2".

`packages/trails-tsc/lib/build-views.ts` also calls `createVirtualizedProgram`, so `packages/tsc-core/lib/program.ts` stays until that file is ported.

## Acceptance criteria

- [ ] `openapi.ts` imports nothing from `typescript-5`, and `ts-json-schema-generator` is on 3.x.
- [ ] `TS5_DEPENDENCY_CONSUMERS` is gone from `.pnpmfile.cjs`.
- [ ] The generated OpenAPI documents are unchanged: `packages/trails-tsc/test/plugins/openapi-*.test.ts` pass with no edited expectation.
