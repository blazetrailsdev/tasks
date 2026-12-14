---
title: "trailties-test-rake-multi-dbs-part-5"
status: in-progress
updated: 2026-12-13
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11409
claim: "2026-12-13T21:21:00Z"
assignee: "trailties-test-railtie-and-engine-small-files-remainder"
blocked-by: null
closed-reason: null
---

## Context

`trailties-test-rake-multi-dbs-part-4` ported the three `schema_format` tests
(`vendor/rails/v8.0.5.2/railties/test/application/rake/multi_dbs_test.rb:1462-1549`) into
`packages/trailties/test/application/rake/multi-dbs.test.ts`; `HashConfig#schemaFormat` was
already ported. The other 15 remain Miss, with these blockers:

1. `db:create and db:drop works on all databases for env`, `db:create:namespace and db:drop:namespace works on specified databases`, `db:setup:namespace works`, and the three `when database_tasks is false ...` tests: `warmSchemaCache` (`packages/trailties/lib/trailties/active-record.ts:359-404`, a `@noRailsEquivalent` `toPrepare` / `afterInitialize` hook) connects at boot and sqlite creates the file; Rails never connects at boot (`activerecord/lib/active_record/railtie.rb:145-185`).
2. The three `... sets the connection back to its original state` tests (`:453`, `:471`, `:491`): a task appended to `Rakefile.ts` is `Unrecognized command "foo"` through `bin/trails`.
3. Five `db:create and db:drop don't raise errors when loading YAML ...` tests: depend on `database-configuration-reads-config-database-yml` (`railties/lib/rails/application/dummy_config.rb`).
4. `after schema is loaded test run on the correct connections` (`:1551`): the written `test/models/book.test.ts` is not found by `trails test`.

## Acceptance criteria

- [ ] All 15 tests ported with Rails names into `multi-dbs.test.ts` and passing.
- [ ] Lib fixes for (1) and (2) land, or are split into their own stories.
- [ ] No `it.skip` without a `PERMANENT-SKIP:` receipt naming a CLAUDE.md section.
