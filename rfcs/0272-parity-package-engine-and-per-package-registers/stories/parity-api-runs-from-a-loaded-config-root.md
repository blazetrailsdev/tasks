---
title: "parity-api-runs-from-a-loaded-config-root"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11141
claim: "2026-12-05T04:56:15Z"
assignee: "parity-api-runs-from-a-loaded-config-root"
blocked-by: null
closed-reason: null
---

## Context

`parity-config-file-holds-packages-and-sources` landed the root
`parity.config.mts` (`sources` + `packages`), `defineParityConfig` /
`findParityConfig` / `loadParityConfig` in `packages/parity/lib/config.ts`,
and moved `MANIFEST_PACKAGES`, `PACKAGE_DIR_OVERRIDES`, `PACKAGE_SRC_SUBDIR`,
`packageSrcDir` (`packages/parity/lib/api-compare/config.ts`), `PKG_SRC_DIRS`
(`test-compare/compare.ts`) and `getPackageTestFiles`
(`test-compare/extract-ts-tests.ts`) onto it.

The engine still reads the trails config through a static import and is
rooted at `ROOT_DIR` (`api-compare/config.ts:6`), and the Ruby side still
reads `libPathsManifest()` from `vendor/sources.ts`, not a package's
`rubyRoot`. So `packages/parity/test/fixtures/parity-config/parity.config.ts`
loads, but the API comparer cannot be pointed at it: `compare.ts#main`
(`api-compare/compare.ts:4630`) reads `OUTPUT_DIR` / `ROOT_DIR` manifests.

## Acceptance criteria

- The API comparer's entry (`parity api`) takes its root and package table
  from `loadParityConfig(cwd)`, and the Ruby extractor's `LIB_PATHS_JSON` is
  built from each package's `rubyRoot` (defaulting to `sources`).
- `packages/parity/test/fixtures/parity-config/` gains a two-file Ruby source
  and its TS port, and a test runs the API comparer over it green.
- Each `packages` row gains its Ruby root (defaulting to its `sources`
  package's `libPath`), its Ruby namespaces and its register directory, and
  each field has a reader in the engine.
- `pnpm parity:api` and `pnpm parity:test` numbers are unchanged.
