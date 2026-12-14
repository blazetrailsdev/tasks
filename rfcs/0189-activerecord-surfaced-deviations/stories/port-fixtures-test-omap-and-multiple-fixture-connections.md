---
title: "port-fixtures-test-omap-and-multiple-fixture-connections"
status: draft
updated: 2026-12-01
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["activerecord"]
deps:
  - configuration-file-parse-through-psych-unsafe-load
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

Split from `activerecord-port-fixtures-test-remaining-excluded-cases`, which ported
`TransactionalFixturesOnConnectionNotification`, `InvalidTableNameFixturesTest` and
`FixturesBrokenRollbackTest`. Two entries for
`vendor/rails/v8.0.5.2/activerecord/test/cases/fixtures_test.rb` are still in
`scripts/parity/unported-files/unscoped.ts`:

- `FixturesTest` "omap fixtures" (`fixtures_test.rb:571-580`). `categories_ordered.yml`
  (`vendor/rails/v8.0.5.2/activerecord/test/fixtures/categories_ordered.yml`) opens with
  the local tag `--- !omap`. Psych's ToRuby visitor resolves it
  (`packages/ruby-compat/lib/psych/visitors/to-ruby.ts:134,338`), but
  `ActiveSupport::ConfigurationFile#parse`
  (`packages/activesupport/lib/configuration-file.ts:33-37`) still reads through the
  `psych-adapter` `parse`, which resolves `!!omap` only
  (`packages/activerecord/test/cases/fixture-set/file.trails.test.ts:23-32`). Converging
  `parse` onto `Psych.unsafeLoad` was tried here and reverted: every mapping comes back a
  ruby-compat `Hash`, and `FixtureSet::File#validate`, `configuration-file-render.test.ts`
  and the other consumers read plain objects. That is the open decision recorded on
  `configuration-file-parse-through-psych-unsafe-load`. Once it lands, mirror
  `categories_ordered.yml` under `packages/activerecord/test/cases/fixture-set/test-data/`
  (TSE loop) and port the test with
  `new FixtureSet(null, "categories", Category, <root>/categories_ordered)`.
- `MultipleFixtureConnectionsTest` (5 tests, `fixtures_test.rb:1645-1760`). Rails defines
  them only under `current_adapter?(:SQLite3Adapter) && !in_memory_db?`, against
  `test/fixtures/fixture_database.sqlite3` and a `readonly` config. `TestFixtures`'
  `setupSharedConnectionPool` / `teardownSharedConnectionPool`
  (`packages/activerecord/lib/test-fixtures.ts:316-353`) are ported now; what is missing
  is `clean_up_connection_handler` in the test case and a file-backed SQLite lane the
  `setup` (`:1651-1665`) can establish `default` / `readonly` configs against. The
  `describe("MultipleFixtureConnectionsTest")` block in
  `packages/activerecord/test/cases/fixtures.test.ts` currently holds only the nested
  `CompositePkFixturesTest`.

## Acceptance criteria

- [ ] "omap fixtures" is ported with Rails' body and its `unscoped.ts` entry deleted.
- [ ] The five `MultipleFixtureConnectionsTest` tests are ported with Rails' names and
      assertions, gated as Rails gates them, and their `unscoped.ts` entry deleted.
- [ ] `pnpm parity:test` delta is non-negative.
