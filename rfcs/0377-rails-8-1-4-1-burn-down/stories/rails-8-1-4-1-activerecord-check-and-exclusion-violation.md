---
title: "rails-8-1-4-1-activerecord-check-and-exclusion-violation"
status: in-progress
updated: 2026-12-15
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11471
claim: "2026-12-15T16:22:18Z"
assignee: "collection-proxy-insert-upsert-reset-and-unpersisted-deprecation"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1 adds `ActiveRecord::CheckViolation` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/errors.rb:296`), translated by
`abstract_mysql_adapter.rb:904`, `sqlite3_adapter.rb:736` and `postgresql_adapter.rb:844`. trails has neither it nor `ExclusionViolation`.
The migrations-and-schema burn-down left these upstream-added tests unported:

- `migration/check_constraint_test.rb:321-353` `CheckConstraintViolationTest` (violation on insert / on update)
- `migration/exclusion_constraint_test.rb:201-210` exclusion constraint violation on update
- `migration/exclusion_constraint_test.rb:95-104` add exclusion constraint with multiline expression (PostgreSQL `exclusion_constraints` reading)
- `migration_test.rb:469-482` respond to for migration method (`Migration#respond_to_missing?`)
- `schema_loading_test.rb:45-71` schema loading doesnt query when schema cache is loaded

## Acceptance criteria

- [ ] `CheckViolation` / `ExclusionViolation` ported and raised by each adapter's `translate_exception` as Rails does.
- [ ] Each test above ported verbatim, or recorded as not ported with its reason.
