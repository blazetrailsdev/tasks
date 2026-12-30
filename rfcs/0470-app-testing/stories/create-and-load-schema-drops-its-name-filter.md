---
title: "createAndLoadSchema drops its name filter, as Rails has none"
status: closed
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: the name filter this story would remove never reached main. The operator ruled for Rails' shape on 2026-12-30, and trails#12075 dropped the filter before merging."
---

## Context

`TestDatabases.createAndLoadSchema(i, { envName, name })`
(`packages/activerecord/lib/test-databases.ts`) takes a `name` that rebuilds one database of
the environment. Rails has no such keyword: `create_and_load_schema(i, env_name:)`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/test_databases.rb:26-39`) walks every
config of `configs_for(env_name: env_name, include_hidden: true)`. trails#12075 added it for
`create-and-load-schema-rebuilds-every-test-database`, and its two `if` arms and its `throw`
carry `@inventedArm … — CONVERGEABLE` receipts naming this story.

Rails' lever for managing the databases yourself is `parallelize(parallelize_databases: false)`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/test_case.rb:106-122`), or
`config.active_support.parallelize_test_databases = false`. The application then writes its own
rebuild from the same public calls the method body makes: `configsFor({ envName, name })`,
`DatabaseTasks.reconstructFromSchema(dbConfig, null)` and `Base.establishConnection()`.

## Acceptance criteria

- [ ] `createAndLoadSchema(i, { envName })` has Rails' signature and Rails' body: the `name`
      option, the lookup, the `AdapterNotSpecified` raise and the three receipts are gone.
- [ ] `packages/website/docs/guides/testing.md` shows an application rebuilding one database
      for a worker with those public calls, and that code works in a two-database app.
- [ ] The test "rebuilds only the named database" in
      `packages/activerecord/test/cases/test-databases.trails.test.ts` is removed.
