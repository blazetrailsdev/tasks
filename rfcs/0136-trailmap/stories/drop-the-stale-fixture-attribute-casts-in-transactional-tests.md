---
title: "Drop the fixture-attribute casts in test/support/transactional-tests.ts"
status: draft
updated: 2026-12-31
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found after trailmap#311. `test/support/transactional-tests.ts:11-13` (`withoutTransactionalTests`)
and `:40-44` (`withoutFixtures`) cast the test case because test-help once left
`useTransactionalTests`, `fixtureTableNames` and `fixtureSets` out of `TestCase`'s types. The
installed alpha0.19 declares all three (`node_modules/@blazetrails/trailties/dist/test-help.d.ts`,
from trails#10337), so the casts, and the comments naming
`test-help-types-use-transactional-tests` (done) and `test-help-types-fixture-class-attributes`
(closed), are stale. No version bump is needed.

`withoutTransactionalTestsFor` in the same file is not part of this: it waits on a release with
trails#12050 and belongs to `trailmap-drops-its-test-help-wrapper-and-converts-story-pages`.

Keep the `@blazetrails/activesupport/testing/autorun` import in `withoutFixturesIn` (`:60`). On
alpha0.19 it is what makes `({ testCase })` typecheck in the tests; test-help carries the import
itself only from the release with trails#12089.

## Acceptance criteria

- `withoutTransactionalTests` is deleted and its callers assign
  `X.useTransactionalTests = false`, as Rails' `self.use_transactional_tests = false`.
- `withoutFixtures` takes a `typeof TestCase` and assigns `fixtureTableNames` and `fixtureSets`
  without a cast.
- The comments no longer describe a missing type. `pnpm build` and `pnpm test` pass. An
  attribute that still does not typecheck is filed against trails, not cast again.
