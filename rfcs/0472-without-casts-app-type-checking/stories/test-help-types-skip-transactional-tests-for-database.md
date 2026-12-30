---
title: "test-help's TestCase types omit skipTransactionalTestsForDatabase"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["trailties", "activerecord"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12050
claim: "2026-12-30T00:22:14Z"
assignee: "abstract-class-model-compiles-under-trails-tsc"
blocked-by: null
closed-reason: null
---

## Context

trailties' `test-help` augments `TestCase` with the fixtures class methods and `useTransactionalTests` (`dist/test-help.d.ts:10-13` in alpha0.19), but not with `skipTransactionalTestsForDatabase` or `useTransactionalTestsForDatabase`. Both exist at runtime (`packages/activerecord/lib/test-fixtures.ts:42-55`), so an app that calls one from its `test/test-helper.ts` gets `TS2339: Property 'skipTransactionalTestsForDatabase' does not exist on type 'typeof TestCase'`.

Rails: `skip_transactional_tests_for_database` and `use_transactional_tests_for_database` are class methods of `ActiveRecord::TestFixtures` (`activerecord/lib/active_record/test_fixtures.rb`).

trailmap needs the first for its `stats` database, and casts around the gap in `test/support/transactional-tests.ts` (`withoutTransactionalTestsFor`).

## Acceptance criteria

- After `import "@blazetrails/trailties/test-help"`, `TestCase.skipTransactionalTestsForDatabase("stats")` and `TestCase.useTransactionalTestsForDatabase("stats")` type-check with no cast, held by a type test.
- After trailmap installs that release, `withoutTransactionalTestsFor` is deleted and `test/test-helper.ts` calls the method directly.
