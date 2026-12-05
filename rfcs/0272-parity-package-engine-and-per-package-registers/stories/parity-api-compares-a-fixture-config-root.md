---
title: "parity-api-compares-a-fixture-config-root"
status: closed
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
closed-reason: "FALSIFIED: split premise withdrawn; ceiling lifted and the work shipped in trails#11141"
---

## Context

Split from `parity-api-runs-from-a-loaded-config-root` (LOC ceiling). That PR
gave each `packages` row `rubyRoot` / `rubyNamespaces` / `registerDir` with
readers in `packages/parity/lib/config.ts` (`packageRubyRoot`,
`packageRubyNamespaces`, `packageRegisterDir`, `libPathsFromConfig`), and
`api-compare/ruby-extract.ts#runRubyExtract` now builds `LIB_PATHS_JSON` from
the loaded config.

Still rooted at the trails checkout: `api-compare/config.ts:6` (`ROOT_DIR`,
`OUTPUT_DIR`, and its static `parity.config.js` import),
`extract-ts-api.ts#main` (`ROOT_DIR`, `packageSrcDir`,
`packages/<dir>/tsconfig.json`), and `compare.ts#main` (reads
`OUTPUT_DIR/rails-api.json` / `ts-api.json`).

## Acceptance criteria

- `parity api` takes its root, output dir and package table from
  `loadParityConfig(cwd)`; the TS extractor and comparer accept them instead
  of module constants.
- `packages/parity/test/fixtures/parity-config/` gains a two-file Ruby source
  under its `rubyRoot` and its TS port, and a test runs the API comparer over
  it green.
- `pnpm parity:api` / `pnpm parity:test` numbers unchanged.
