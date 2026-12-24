---
title: "activerecord: burn the 97 no-standalone-associations warnings in 22 test files"
status: ready
updated: 2026-09-30
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`blazetrails/no-standalone-associations` reports a test that adds an association after the class, with
`Associations.<macro>.call(Model, …)`, instead of declaring it in the class. It is a warning, and
`pnpm parity:lint:counts` compares each file's count with `origin/main`, so a count can only fall. The
exclude file this story first named is gone.

On trails `main` (56bbc40179) the rule reports **97** warnings in 22 files of `packages/activerecord/test/`:

- `cases/associations/source-type-validation.trails.test.ts` — 20
- `cases/associations/join-dependency-quoting.trails.test.ts` — 11
- `cases/associations/collection-proxy-count.trails.test.ts` — 8
- `cases/associations/disable-joins-nested-through.trails.test.ts` — 8
- `cases/associations/required.test.ts` — 7
- `cases/associations/cp-count-disable-joins-through.trails.test.ts` — 5
- `cases/associations/disable-joins-polymorphic-nonid-pk.trails.test.ts` — 5
- `cases/associations/disable-joins-routing-widening.trails.test.ts` — 5
- `cases/reserved-word.test.ts` — 5
- `cases/reflection.test.ts` — 4
- `cases/associations/association-scope.trails.test.ts` — 2
- `cases/associations/has-one-associations.test.ts` — 2
- `cases/associations/join-dependency-alias-tracker.trails.test.ts` — 2
- `cases/associations/join-dependency-duplicate-objects.trails.test.ts` — 2
- `cases/associations/join-dependency-nested-hydration.trails.test.ts` — 2
- `cases/autosave-association.trails.test.ts` — 2
- `cases/reflection.trails.test.ts` — 2
- `cases/associations/join-dependency-belongs-to-dedup.trails.test.ts` — 1
- `cases/associations/join-dependency-extra-columns.trails.test.ts` — 1
- `cases/associations/join-dependency-polish.trails.test.ts` — 1
- `cases/autosave-association.test.ts` — 1
- `cases/relation/unscope-coverage.trails.test.ts` — 1

## Acceptance criteria

- [ ] Each test moves onto canonical models (`packages/activerecord/test/models/`) mirroring the Rails test it ports.
- [ ] The rule reports no warning in `packages/activerecord/test/`, with no new `eslint-disable`.

## Verification

```bash
pnpm exec eslint <changed test files> && pnpm parity:lint:counts
```
