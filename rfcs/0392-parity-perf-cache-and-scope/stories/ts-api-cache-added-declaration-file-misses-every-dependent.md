---
title: "ts-api cache: adding a declaration file re-extracts every dependent"
status: in-progress
updated: 2026-12-23
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11749
claim: "2026-12-23T10:04:35Z"
assignee: "parity-vendored-sources-load-from-the-consumer"
blocked-by: null
closed-reason: null
---

## Context

trails#11726 keys a cached `ts-api` extraction by the declarations its checker consulted. A second key still covers whole packages: `shapeFor` (`packages/parity/lib/shared-cache.ts:172`) records a hash of every declaration file NAME of each package the extraction reads (`namesKey`, `shared-cache.ts:170`), and `currentInputs` (`packages/parity/lib/api-compare/extract-ts-api.ts:289`) misses when one changed.

So adding or removing any file in `packages/redis/lib` or `packages/tzinfo/lib` re-extracts every package that loads `activesupport`, about 45, though none of them resolves the file. The key exists because an import that resolved to nothing, or to another file, could resolve differently once a file appears.

`programAmbience` (`packages/parity/lib/api-compare/consulted-declarations.ts:193`) already loads a program without checking it when a loaded-only key changed. A shape change could take the same path, if the loaded program's resolutions are also compared.

## Acceptance criteria

- [ ] Adding or removing a declaration file that no dependent resolves serves those dependents from the shared cache.
- [ ] A package whose import newly resolves, or resolves to another file, because of the added or removed file is extracted again, shown by a test that compares with a fresh extraction.
- [ ] The number of packages served after adding one file to `packages/redis/lib` is measured before and after.
