---
title: "Generated postgresql database config hardcodes host and port"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:37Z"
assignee: "generated-postgresql-config-hardcodes-host-and-port"
blocked-by: null
closed-reason: null
---

## Context

Rails' `vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/config/databases/postgresql.yml.tt:45-49`
leaves `#host: localhost` and `#port: 5432` commented out in `development`/`test`,
so the `pg` driver falls back to libpq's `PGHOST` / `PGPORT` / socket defaults.
trails' `packages/trailties/lib/generators/trails/app/templates/config/databases/postgresql.yml.tt`
emits live `host: "localhost"` and `port: <%= this.database.port %>`
(`packages/trailties/lib/generators/database.ts:92`, `port = 5432`) in each environment, so a
generated app ignores `PGPORT` and always dials 127.0.0.1:5432. Found running
`bin_setup_test.rb`'s `test_bin_setup_output` (trails#11608) against a PG on another port.

## Acceptance criteria

- [ ] The generated postgresql `config/database` emits `host` and `port` only where Rails' template does (commented out, plus the devcontainer `DB_HOST` arm at `:23`), so libpq env defaults apply.
- [ ] `app_generator_test` / `db_system_change` assertions on the postgresql config still match Rails' text through the TS mapping.
