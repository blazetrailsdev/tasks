---
title: "Test database, helpers and base migration class"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-setup
packages: ["strong-migrations"]
deps: ["strong-migrations-config-and-entry"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:37Z"
assignee: "strong-migrations-test-support"
blocked-by: null
---

## Context

RFC § Design 9. Upstream: `test/test_helper.rb` (170 lines),
`test/support/active_record.rb` (93) and `test/support/helpers.rb` (21). Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

Precedent for a gem's own tables in its own per-worker database:
`packages/devise-security/test/dummy/config/database.ts`.

`Rails.env` is swapped in `outside_developer_env`; here that is `TopLevel.Trails`.

## Acceptance criteria

- [ ] The package has its own database per worker on each lane, holding the tables in `test/support/active_record.rb`, including the partitioned `items` table and the `citext` and `btree_gist` extensions on PostgreSQL.
- [ ] Every helper in `test_helper.rb` is ported under its camelCase name.
- [ ] `migrate` raises `e.cause ?? e`, as upstream does.
- [ ] `withLockedTable` holds its lock on a second connection and always releases it.
- [ ] Fixture migrations for Active Record 8.2 options type-check, with the option cast in the fixture.
- [ ] Running the suite twice in a row against the same database passes.
