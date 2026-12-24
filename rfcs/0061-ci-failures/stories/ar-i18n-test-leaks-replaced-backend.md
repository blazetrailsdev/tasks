---
title: "i18n.trails.test.ts leaks its replaced I18n backend into later files"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/test/cases/i18n.trails.test.ts:8` calls
`I18n.setBackend(new I18n.Simple())`, translates, reloads, and never puts the old
backend back. The AR `cases` lane shares one fork between files
(`vitest.config.ts:883`, `isolate: AR_SPLIT !== "cases"`), so the replaced backend
is left initialized for every later file. When a later file is the first to import
`@blazetrails/actionview`, `packages/actionview/lib/action-view.ts` pushes its
`en` locale onto `I18n.loadPath()` after that backend has loaded, and the locale is
never read.

Reproduces every time:

    AR_SPLIT=cases pnpm vitest run --project activerecord --no-file-parallelism \
      packages/activerecord/test/cases/i18n.trails.test.ts \
      packages/activerecord/test/cases/date-helper-integration.trails.test.ts

`date-helper-integration.trails.test.ts:15` receives
`Translation missing: en.datetime.distance_in_words.about_x_hours`. It was seen in CI
on trails#11690, job "Active Record MariaDB Tests (2)", where the isolated re-run
passed, so the lane hides it.

`packages/activerecord/test/cases/associations/has-many-associations.test.ts:2497`
also calls `I18n.setBackend(new I18n.Simple())`; check whether it restores.
`validations/i18n-validation.test.ts` (`beforeEach` / `afterEach`) saves and restores
both the load path and the backend, which is the shape to copy.

## Acceptance criteria

- [ ] `i18n.trails.test.ts` restores the I18n backend it replaced, also when the test fails.
- [ ] `has-many-associations.test.ts` restores its backend, or is confirmed to do so already.
- [ ] The command above passes.
