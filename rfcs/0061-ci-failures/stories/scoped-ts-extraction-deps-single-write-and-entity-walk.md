---
title: "scoped-ts-extraction-deps-single-write-and-entity-walk"
status: done
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11355
claim: "2026-12-11T15:58:01Z"
assignee: "ar-shard2-oom-reconnect-recursion-burst"
blocked-by: null
closed-reason: null
---

## Context

trails#11317 made a scoped TS extraction carry its package's dependencies:
the CLI block at the end of `packages/parity/lib/api-compare/extract-ts-api.ts`
runs `main([scope, ...deps])`, then re-reads `ts-api.json`, moves every
package but the scope under `depPackages` (`packages/parity/lib/types.ts`,
`ApiManifest`) and rewrites the file. `compare.ts`'s dependency signature
pool reads `ts.packages[depKey] ?? ts.depPackages?.[depKey]`.

Left from review of that PR:

1. The split happens after `main()` has written the file, so `main`'s
   `foreignAbsolutePath` check and source digest describe the pre-split
   artifact. `main` should take the dependency list and write the split
   manifest in its one write.
2. No test covers the split or the `depPackages` fallback.
3. `buildEntitiesByName` (`compare.ts`, called with `depKeysOf(pkg)`) still
   reads only `ts.packages`, so in a scoped run the inherited-method and
   constructor walks cannot cross into a dependency, where the unscoped run
   can. Scoped and unscoped can still disagree there.
4. CI's "Rails API/Test Comparison (scoped)" job is skipped when a diff
   spans `packages/parity`, so the scoped arm is only exercised by later
   single-package PRs.

## Acceptance criteria

- [ ] `main()` in `extract-ts-api.ts` writes `packages` and `depPackages` in
      one write; the CLI block no longer re-reads the file.
- [ ] `buildEntitiesByName` reads `ts.depPackages` for a dependency missing
      from `ts.packages`, as the dependency signature pool does.
- [ ] A test in `packages/parity/test/api-compare/` pins that a scoped
      manifest's `depPackages` supplies a dependency's signatures and
      entities, and that `packages` holds only the scope.
