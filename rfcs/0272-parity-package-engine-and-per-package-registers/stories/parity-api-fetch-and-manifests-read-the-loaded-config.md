---
title: "parity-api-fetch-and-manifests-read-the-loaded-config"
status: draft
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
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

From trails#11141. `orchestrate.ts#main(argv, cwd)` now passes the loaded
config to the Ruby extractor, the TS extractor and `compare.ts#main`, but its
other phases still read trails' registry directly: `runFetch`
(`vendor/fetch.ts`, over `SOURCES`), `build-rails-privates-manifest.ts`
(`libPathsManifest()` at `:610,737`) and `build-rails-file-structure-manifest.ts`,
plus `report-void-returns.ts:302` / `report-key-reads.ts:535`. Pointed at a
non-checkout config, `parity api` therefore still fetches and projects trails'
sources and writes `packages/parity/lib/api-compare/output/`.

## Acceptance criteria

- `runFetch` and both manifest builders take the loaded config's `sources`
  and root (`libPathsFromConfig`, `libEntryFilesManifest(sources, vendorDir)`).
- `orchestrate.ts#main(argv, cwd)` over `packages/parity/test/fixtures/parity-config/`
  runs green end to end in a test, writing under the fixture's output dir.
- `pnpm parity:api` numbers unchanged.
