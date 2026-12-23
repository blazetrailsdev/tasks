---
title: "ci-test-comparison-passes-extra-test-paths"
status: draft
updated: 2026-12-23
rfc: "0332-parity"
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

`packages/parity/lib/test-compare/orchestrate.ts` passes `extract-ruby-tests.rb` both `TEST_PATHS_JSON` and `TEST_EXTRA_PATHS_JSON`. The CI comparison job runs the script itself and sets only `TEST_PATHS_JSON` (`.github/workflows/ci.yml:2381`), as does `scripts/ci/scoped-comparison.sh:73`, and `vendor:fetch` has no flag that prints the extra paths.

So the tests under pagy's and dotenv's `extraTestPaths` (`vendor/sources.ts`) are compared locally and not on CI. At b12f208536, run 51236027166 reports pagy 407/407 in 71 files, dotenv 171/180, overall 46652/48466. A local `pnpm parity:test` reports pagy 427/427 in 73 files, dotenv 173/182, overall 46674/48488.

## Acceptance criteria

- [ ] Every CI job that runs `extract-ruby-tests.rb` passes the extra test paths.
- [ ] pagy, dotenv and the overall count are the same in the CI log and in a local `pnpm parity:test`.
