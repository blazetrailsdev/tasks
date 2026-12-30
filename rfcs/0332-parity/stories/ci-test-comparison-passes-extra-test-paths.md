---
title: "ci-test-comparison-passes-extra-test-paths"
status: in-progress
updated: 2026-12-30
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: 1
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/orchestrate.ts` passes `extract-ruby-tests.rb` both `TEST_PATHS_JSON` and `TEST_EXTRA_PATHS_JSON`. The CI comparison job runs the script itself and sets only `TEST_PATHS_JSON` (`.github/workflows/ci.yml:2779`), as does `scripts/ci/scoped-comparison.sh:73`, and `vendor:fetch` has no flag that prints the extra paths.

So the tests under pagy's and dotenv's `extraTestPaths` (`vendor/sources.ts`) are compared locally and not on CI. At b12f208536, run 51236027166 reports pagy 407/407 in 71 files, dotenv 171/180, overall 46652/48466. A local `pnpm parity:test` reports pagy 427/427 in 73 files, dotenv 173/182, overall 46674/48488.

flipper has the largest gap. trails PR 12062 adds `lib/flipper/spec` to flipper's
`extraTestPaths`, so that `parity:test` credits the two shared adapter suites
(`vendor/flipper/v1.5.1/lib/flipper/spec/shared_adapter_specs.rb` and
`lib/flipper/test/shared_adapter_test.rb`) to each adapter that runs them. At
c19bf7d74f a local run reports flipper 866/3497. Without the extra paths, as on CI,
it is 754/2185, `memory_spec.rb` matches none of its tests, and 3 shared examples are
reported as misplaced. The 112 shared examples are outside CI's assertion ratchet
until this lands, for `Memory` and for every later adapter.

The extraction cache (`RUBY_EXTRACTION_HIT`) must also miss when the extra paths
change.

## Acceptance criteria

- [ ] Every CI job that runs `extract-ruby-tests.rb` passes the extra test paths.
- [ ] pagy, dotenv, flipper and the overall count are the same in the CI log and in a local `pnpm parity:test`.
