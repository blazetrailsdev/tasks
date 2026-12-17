---
title: "rails-8-1-4-1-activerecord-migration-respond-to-and-schema-loading-tests"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11524
claim: "2026-12-17T01:51:07Z"
assignee: "activemodel-normalization-and-dirty-are-concerns"
blocked-by: null
closed-reason: null
---

## Context

`rails-8-1-4-1-activerecord-check-and-exclusion-violation` ported `CheckViolation` /
`ExclusionViolation` and their constraint tests, but left two upstream-added tests:

- `vendor/rails/v8.1.4.1/activerecord/test/cases/migration_test.rb:469-482`
  `test_respond_to_for_migration_method`: `undef_method :create_table` on a
  `Migration::Current` subclass, then `respond_to?(:create_table)` answered by
  `Migration#respond_to_missing?` (`migration.rb:1179-1181`) and the class-level
  `respond_to_missing?` (`migration.rb:786-789`). trails' typed forwarders
  (root CLAUDE.md § "Records are not Proxies", Migration half) mean there is no
  `undef_method`; decide the port shape (`rbObjRespondTo` over `isRespondTo`).
- `vendor/rails/v8.1.4.1/activerecord/test/cases/schema_loading_test.rb:45-71`
  `test_schema_loading_doesnt_query_when_schema_cache_is_loaded`: needs
  `with_temporary_connection_pool`, `schema_cache.load!` / `add`, `disconnect!`,
  `reload_schema_from_cache` and `assert_no_queries(include_schema: true)` around
  `load_schema`. trails: `packages/activerecord/test/cases/schema-loading.test.ts`.

## Acceptance criteria

- [ ] Both tests ported with Rails' names, or closed with a cited reason.
