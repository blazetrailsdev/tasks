---
title: "parity-output-dir-is-per-unit"
status: in-progress
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11519
claim: "2026-12-17T02:42:19Z"
assignee: "parity-output-dir-is-per-unit"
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
- The `privates-manifest` step writes the gitignored
  `packages/parity/eslint/rails-private-methods.json`, which the `rails-private`
  step then reads. (It rewrites the tracked `rails-private-methods.generated.ts`
  only unscoped: `build-rails-privates-manifest.ts` guards it on `scope === null`.)

`class-paths.ts --check` writes nothing.

Two scoped runs at once would read each other's half-written manifests.

## Acceptance criteria

- [ ] `PARITY_OUTPUT_DIR` redirects every api-compare and test-compare output,
      Ruby extractors included, and the gitignored ESLint manifests, to a given
      directory; unset, the paths are unchanged. Committed manifests stay put.
- [ ] Two `scoped-comparison.sh` runs with a directory each can run at once and
      write none of the default paths.
- [ ] A test runs two scoped extracts into two directories and finds each
      manifest holds only its own package.
