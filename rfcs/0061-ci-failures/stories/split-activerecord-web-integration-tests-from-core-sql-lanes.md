---
title: "Split AR's web-integration tests out of the core SQL lanes so web-stack changes stop running full AR"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11391
claim: "2026-12-13T03:00:37Z"
assignee: "repo-checks-runs-tool-own-suites-on-package-only-prs"
blocked-by: null
closed-reason: null
---

## Context

trails#11330 scopes the SQL lanes by the workspace dependency graph
(`scripts/ci/sql-lanes.mjs`): a change upstream of `activerecord` runs every
SQL lane in full. `packages/activerecord/package.json` declares
`@blazetrails/rake` as a dependency and `@blazetrails/actionpack`,
`actionview` and `rack` as devDependencies, so the whole web stack
(actionpack, actionview, rack\*, rake, tse-compiler, builder, html-sanitizer,
nokogiri, useragent, listen, libxml-ruby) is upstream of the core suite. An
actionpack-, actionview-, rack- or html-sanitizer-only PR therefore runs all
three shards of SQLite, PostgreSQL and MariaDB over every suite.

The edges come from a small set of files:

- `packages/activerecord/lib/middleware/database-selector.ts`,
  `lib/middleware/shard-selector.ts` (Rails:
  `vendor/rails/v8.1.4.1/activerecord/lib/active_record/middleware/`)
- `packages/activerecord/lib/migration.ts`, `lib/trailties/databases.ts`
- `test/cases/date-helper-integration.trails.test.ts`,
  `test/cases/collection-renderer-integration.trails.test.ts`,
  `test/cases/connection-management.test.ts`,
  `test/cases/forbidden-attributes-protection.trails.test.ts`,
  `test/serialization-types.trails.test.ts`

## Acceptance criteria

- The tests that load actionpack/actionview/rack run as their own SQL-lane
  suite (or test project) that `sql-lanes.mjs` scopes separately, so a change
  confined to the web stack runs only that suite, not the core
  `activerecord` shards.
- The core suite's upstream, as `upstream("activerecord")` computes it, no
  longer contains actionpack, actionview or rack; lib-side imports stay where
  Rails puts them (the middleware is Rails' file layout), and the split is
  done by test selection, not by moving ported code.
- `scripts/ci/sql-lanes.test.mjs` pins the new answer: an actionpack-only
  change scopes to the web-integration suite.
- `ci-suite-coverage.test.ts`'s drift guard still holds (SUITES equals the
  shard-queue lines plus activerecord-cli).
