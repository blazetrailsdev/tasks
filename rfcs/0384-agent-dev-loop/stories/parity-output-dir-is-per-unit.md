---
title: "parity-output-dir-is-per-unit"
status: draft
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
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

`parity-changed-runs-units-in-parallel` wants `pnpm parity:changed` to run its
per-unit `scripts/ci/scoped-comparison.sh <pkg>` steps in a pool. Its own
acceptance criteria require every file a scoped run writes to be per-package
or written only by the unscoped steps, else the units stay serial. The audit
for that story found none is per-package:

- `packages/parity/lib/api-compare/config.ts:8` `OUTPUT_DIR` (`api-compare/output/`):
  `extract-ts-api.ts:701` writes `ts-api.json`, `extract-ruby-api.rb:161,6244`
  writes `rails-api.json` holding only the scoped package (`RUBY_API_OUTPUT_PATH`
  overrides only this one), and `compare.ts:7328-7631` writes the comparison
  outputs every `lint-*` / `report-*` step then reads (about 40 files under
  `packages/parity/lib` name `OUTPUT_DIR` or `"output"`).
- `packages/parity/lib/test-compare/` `OUTPUT_DIR`: `extract-ruby-tests.rb:3265`
  (`rails-tests.json`), `extract-ts-tests.ts:85` (`ts-tests.json`), `compare.ts:1723`.
- The `privates-manifest` step, `api-compare/build-rails-privates-manifest.ts:126-154`,
  rewrites the tracked `packages/activesupport/test/support/rails-private-methods.generated.ts`,
  and `eslintManifestDir` (`parity.config.ts:25`, `packages/parity/eslint`) is shared.
- `class-paths.ts:811,1629,1779` writes its record.

Two scoped runs at once would read each other's half-written manifests.

## Acceptance criteria

- [ ] One environment variable (for example `PARITY_OUTPUT_DIR`) redirects every
      api-compare and test-compare output, Ruby extractors included, and the
      ESLint manifest dir, to a given directory; unset, the paths are unchanged.
- [ ] `scoped-comparison.sh` can run with a per-unit directory, and the privates
      manifest step and the class-paths record either honour it or are moved to
      the unscoped half so they run once.
- [ ] A test runs two scoped extracts into two directories and finds each
      manifest holds only its own package.
