---
title: "rails-test-name-parity-rollout-abstractcontroller"
status: ready
updated: 2026-08-28
rfc: "0332-parity"
cluster: null
packages: [scripts]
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

`blazetrails/rails-test-name-parity` (PR #7131) is a per-`it()` only-shrink
ratchet over TS-only tests sitting in Rails-named test files. Enrollment is four
registrations that must stay in sync:

- `PACKAGE_DIRS` in `scripts/build-rails-test-names-manifest.ts`
- `ENROLLED` in `scripts/tighten-rails-test-name-parity.ts`
- the rule's `files` block in `eslint.config.mjs`
- the `Rails test-name parity ratchet` step in `.github/workflows/ci.yml`

Enrolled so far: `arel` (#7125/#7131), `date` (#7155), and `did-you-mean` +
`i18n` (both seeded to nothing, since their `parity:test` extra counts were 0).

`abstractcontroller` has 37 TS-only tests as of 2026-08-28, so it seeds to a real mark and then
burns down.

## Acceptance criteria

- `abstractcontroller` is added to all four registrations, and its mark is seeded with
  `pnpm tsx scripts/tighten-rails-test-name-parity.ts --seed`.
- Each TS-only test moves into the file's `.trails.test.ts` twin (the shape
  #7125 used for arel's 297), narrowing the mark with
  `pnpm parity:test:names:tighten` — never widening it.
- No test renamed; `pnpm parity:test` percentages unchanged.
- Split across as many PRs as the 700 LOC ceiling needs.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. `abstractcontroller` is still not enrolled. `actionview` and `globalid` have joined since. The mark is now `packages/parity/eslint/rails-test-name-parity-mark.json`, and the CI registration is the `test-names` gate in `.github/workflows/ci.yml:2759`. The test count is from 2026-08-28; seed the mark from a fresh run.
