---
title: "unicode-normalize tables.ts has a generator freshness test"
status: in-progress
updated: 2026-12-06
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11179
claim: "2026-12-06T01:49:27Z"
assignee: "libm-sin-cos-match-glibc"
blocked-by: null
closed-reason: null
---

## Context

trails#11175 added `scripts/generate-unicode-normalize-tables.ts`, which regenerates
`packages/ruby-compat/lib/unicode-normalize/tables.ts` from
`vendor/ruby/v3.3.11/lib/unicode_normalize/tables.rb` by running `ruby` and
`JSON.generate` on each constant. Unlike `scripts/generate-onigmo-ctype.ts`, which
`scripts/generate-onigmo-ctype.test.ts` (registered in `.github/workflows/ci.yml:1045`)
re-runs against the committed module, nothing checks that the committed tables still
match the generator, so a hand edit to `tables.ts` or a vendor bump would not be caught.

## Acceptance criteria

- [ ] `scripts/generate-unicode-normalize-tables.test.ts` runs the generator and asserts
      it reproduces the committed `tables.ts` (after prettier), skipping where
      `vendor/ruby` or `ruby` is absent, as the onigmo test does.
- [ ] Registered in CI the way `generate-onigmo-ctype.test.ts` is.
