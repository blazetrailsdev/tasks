---
title: "Tooling-test @inlinedFrom fixtures derive the active Rails version instead of hard-coding it"
status: in-progress
updated: 2026-12-02
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11007
claim: "2026-12-02T11:26:40Z"
assignee: "gemfile-lock-citations-in-vendor-sources-are-checked-against-the-tree"
blocked-by: null
closed-reason: null
---

## Context

`scripts/vendor-recite.ts:62-65` (`inlinedFromPattern`) matches a citation
without the `vendor/` prefix only when it follows a literal `@inlinedFrom`
tag on the same line. Tooling tests build that tag from a constant
(`const TAG = "@inlinedFrom"`, then `${TAG} ActiveModel::API#initialize rails/v8.0.5.2/…`),
so the version in the fixture string is invisible to `pnpm vendor:recite` and
to `scripts/vendor-citations.test.ts`. The Rails `v8.0.5.2` flip (trails#10554)
left these at `rails/v8.0.2/…` with every gate green; trails#10987 fixed them
by hand. trails#10999 widened the gate to `vendor/sources.ts` and
`vendor/README.md` but left this class alone.

Unprefixed `rails/v<version>/…` strings on `main` after trails#10999:

- `eslint/inlined-from-placement.test.mjs` (12)
- `scripts/api-compare/inlined-from-tags.test.ts` (9), e.g. `:4`, `:6`, `:30`
- `scripts/api-compare/lint-inlined-from.test.ts` (6)
- `scripts/api-compare/extract-ts-api.test.ts` (4)
- `scripts/api-compare/compare-inlined-from.test.ts` (3)
- `scripts/api-compare/inlined-bodies.test.ts` (3)
- `eslint/no-freeform-comments.test.mjs` (2)

Some of these are deliberately stale or fake versions (a test of the stale-tag
arm); those must stay as written.

## Acceptance criteria

- [ ] A fixture string that stands for the active Rails version no longer
      hard-codes it: it derives the segment from `activeVersion` /
      `lockedVersions` (as `scripts/vendor-recite.test.ts` does), so a ref bump
      needs no hand edit and no gate.
- [ ] A fixture that is stale on purpose uses a version that can never be
      active (`v0.0.0`), so it reads as intent and not as a missed bump.
- [ ] `git grep -nE "rails/v8\.[0-9.]+/" -- 'scripts/**/*.test.ts' 'eslint/*.test.mjs' | grep -v vendor/rails`
      prints nothing.
