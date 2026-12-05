---
title: "parity-api-fetch-and-manifests-read-the-loaded-config"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11156
claim: "2026-12-05T14:24:46Z"
assignee: "parity-api-fetch-and-manifests-read-the-loaded-config"
blocked-by: null
closed-reason: null
---

## Context

From trails#11141. `orchestrate.ts#main(argv, cwd)` now passes the loaded
config to the Ruby extractor, the TS extractor and `compare.ts#main`, but its
other phases still read trails' registry directly: `runFetch`
(`vendor/fetch.ts`, over `SOURCES`), `build-rails-privates-manifest.ts`
(`libPathsManifest()` at `:610,737`) and `build-rails-file-structure-manifest.ts`,
plus `report-void-returns.ts:302` / `report-key-reads.ts:535`. Pointed at a
non-checkout config, `parity api` therefore still fetches and projects trails'
sources and writes `packages/parity/lib/api-compare/output/`.

`vendor:fetch --print-lib-paths` (`libPathsManifest()`) also still feeds
`LIB_PATHS_JSON` to CI's Ruby-extraction step (`.github/workflows/ci.yml`, cache
key and run), `packages/parity/lib/changed.ts:59` and
`api-compare/drift.ts:189`; `packages/parity/test/config.test.ts` asserts it
equals `libPathsFromConfig` until then.

## Acceptance criteria

- `--print-lib-paths` prints `libPathsFromConfig` of the loaded config, so CI,
  `changed.ts` and `drift.ts` read package Ruby roots from it.

- `runFetch` and both manifest builders take the loaded config's `sources`
  and root (`libPathsFromConfig`, `libEntryFilesManifest(sources, vendorDir)`).
- `orchestrate.ts#main(argv, cwd)` over `packages/parity/test/fixtures/parity-config/`
  runs green end to end in a test, writing under the fixture's output dir.
- `pnpm parity:api` numbers unchanged.
