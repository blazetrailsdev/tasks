---
title: "onigmo-ctype-freshness-test-runs-in-ci"
status: in-progress
updated: 2026-12-06
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11192
claim: "2026-12-06T17:34:32Z"
assignee: "onigmo-ctype-freshness-test-runs-in-ci"
blocked-by: null
closed-reason: null
---

## Context

`scripts/generate-onigmo-ctype.test.ts` is registered in the Repo Checks job
(`.github/workflows/ci.yml:1045`), which never runs `pnpm vendor:fetch`. Its
`it.skipIf(!existsSync(NAME2CTYPE))` (`vendor/ruby/v3.3.11/enc/unicode/15.0.0/name2ctype.h`)
therefore always skips in CI, so a hand edit to
`packages/ruby-compat/lib/onigmo-ctype.ts` or a vendor bump goes uncaught.
trails#11179 moved the sibling `generate-unicode-normalize-tables.test.ts` into the
Rails API/Test Comparison job, next to the `tzinfo-data generator freshness check`
step, after `Fetch upstream Ruby sources`.

## Acceptance criteria

- [ ] `generate-onigmo-ctype.test.ts` runs as its own step in the Rails API/Test
      Comparison job after `pnpm vendor:fetch`, and is removed from Repo Checks.
- [ ] A CI log shows the test executing, not skipped.
