---
title: "Port the OpenAPI plugin to the TS 7 API and ts-json-schema-generator 3"
status: ready
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["trails-tsc"]
deps:
  - typescript-7-1-final-pin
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

`packages/trails-tsc/lib/plugins/openapi.ts` builds a TypeScript 5 `Program` with `createVirtualizedProgram` and passes it to `ts-json-schema-generator` 2.10.0. So `.pnpmfile.cjs` holds that package on 5.9.3 through `TS5_DEPENDENCY_CONSUMERS`.

`ts-json-schema-generator` 3.0.0 depends on `typescript` `^7.1.2` (`npm view`, 2026-12-30) and takes a `Program` from `typescript/sync`. A 5.x `Program` cannot be passed to it, so the bump and the port are one change.

This waits for `typescript-7-1-final-pin`. `^7.1.2` does not match the `7.1.1-rc` that trails pins today, so the generator would install its own 7.1.2 and receive a `Program` made by the rc.

No API is missing. TypeScript 7.1.2 has a public `createProgram`, type checker and in-memory files (`createFileSystemLayer`). `packages/activerecord-cli/lib/tsc-wrapper/ar-program.ts` `createArTrailsProgram` already builds a virtualized program that way. See RFC 0125, § "Re-check on TypeScript 7.1.2".

What the port touches:

- **`openapi.ts`**, 2,704 lines. 638 of them name the TypeScript API, and 143 of those call the checker or `forEachChild`. The node guards keep their names, so most of the 638 should survive with a new import. The 143 are the real work.
- **`openapiDocument(program, …)`** is exported and takes a TS 5 `Program`. Its callers in tests change with it: `openapi-fixture.ts`, and the `client`, `formats`, `params` and `rescue` tests, which import `typescript-5`.
- **`modelsPlugins`** (`packages/trails-tsc/lib/models-plugins.ts`) stays on 5.x. It passes the `typescript-5` module to `appModelsPlugin` in `packages/activerecord-cli/lib/ts-plugin.ts`, which is blocked. What comes back is a `TscPlugin`, and `virtualize` takes and returns text, so no 5.x node reaches the 7.x program.
- **`packages/tsc-core/lib/program.ts`** stays until `build-views.ts`, its other caller, is ported.

**Speed is the risk.** The TS 7 checker runs in another process, so each query is a request unless it is batched.

## Acceptance criteria

- [ ] Measured first: the median of three `buildOpenapi` runs on `examples/twitter-clone`, on 5.9.3 and on a prototype of the same checker queries on 7.x. If 7.x takes more than twice as long after batching, stop, record both numbers in RFC 0125, and block this story on them.
- [ ] `openapi.ts` imports nothing from `typescript-5`, and `ts-json-schema-generator` is on 3.x.
- [ ] `TS5_DEPENDENCY_CONSUMERS` is gone from `.pnpmfile.cjs`.
- [ ] The generated OpenAPI documents are unchanged. The `openapi-*.test.ts` files may change how they build a program, and no expectation in them changes.
- [ ] The PR body has the before and after times.

## Notes

The estimate is the ceiling, and the port cannot be split at the `Program` boundary. If it will not fit, ask the operator to lift the ceiling before opening the PR.
