---
title: "tse-stand-in-test-runs-on-actionview-prs"
status: in-progress
updated: 2026-12-18
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11546
claim: "2026-12-18T13:56:17Z"
assignee: "tse-stand-in-test-runs-on-actionview-prs"
blocked-by: null
closed-reason: null
---

## Context

`packages/trails-tsc/test/plugins/tse-stand-in.test.ts` renders every fixture in
`packages/actionview/test/fixtures/` through `packages/actionview/lib/`, and asserts that each
one is compiled. The only lane that runs it is `trails-tsc Tests`, whose command is
`pnpm vitest run packages/trails-tsc packages/tsc-core`. On a PR that lane is gated on
`trails_tsc_affected` (`TRAILS_TSC_RE`, `packages/(trails-tsc|tsc-core)/`) or
`tse_compiler_affected` (`packages/tse-compiler/`): `scripts/ci/plan.mjs:61-62` and `:460-463`.

So a PR that changes only actionview does not run the test, and it fails on `main` after merge.
This has reddened `main` twice: trails#10279 (story `red-00cb851a`, fixed by trails#10286) and
trails#11430 (story `red-e50c6c5e`). Both changed how `PartialRenderer#findTemplate` spells a
partial's directory.

## Acceptance criteria

- A PR that touches `packages/actionview/lib/` or `packages/actionview/test/fixtures/` runs
  `tse-stand-in.test.ts` once it is ready for review. Either widen the `trails-tsc-tests` gate, or
  run this one file in a lane actionview changes already trigger. Prefer the second if it costs
  less, as the full lane takes about 5 minutes.
- `scripts/ci/plan.test.mjs` covers an actionview-only PR.
