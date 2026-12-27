---
title: "Schema level reads migrations_paths and schema_dump from config/database.yml"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11930
claim: "2026-12-27T10:38:27Z"
assignee: "app-migration-schema-reads-database-yml"
blocked-by: null
closed-reason: null
---

## Context

trails#11904 finds an application's databases by file name: every
`db/*schema.rb` is a dump and every `db/*migrate/**` a migration directory
(`packages/app-parity/lib/levels.ts:34`), and `migrationKey`
(`packages/app-parity/lib/schema.ts:350`) takes the database from the directory's
name. `config/database.yml` is never read.

Rails takes both from the configuration instead: `migrations_paths`
(`activerecord/lib/active_record/database_configurations/hash_config.rb:53`) and
`schema_dump` (`hash_config.rb:179`), which can name any file or be `false`. So
a database with `migrations_paths: db/analytics` has migrations that are not
listed at all, and one with `schema_dump: analytics.rb` has no items. A
`levels.schema.paths` entry works around the first only if its directory name
ends in `migrate`.

## Acceptance criteria

- [ ] The databases of the Rails app, with their `migrations_paths` and
      `schema_dump`, are read from `config/database.yml` when it can be read
      statically. ERB that decides one of these keys is reported, not guessed.
- [ ] Migrations in a `migrations_paths` directory of any name are paired by
      database, and `schema_dump: false` gives no dump item.
- [ ] An app without `config/database.yml` is read by file name, as now.
- [ ] Tests cover a renamed migration directory, a renamed dump and
      `schema_dump: false`.
