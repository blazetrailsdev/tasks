---
title: "trails-parity scaffold writes migrations and every database's schema"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11930
claim: "2026-12-27T10:38:27Z"
assignee: "app-migration-schema-reads-database-yml"
blocked-by: null
closed-reason: null
---

## Context

trails#11904 made migrations items of the `schema` level, but `trails-parity
scaffold` does not write them, so a scaffolded port no longer starts at 100% of
its schema. Writebook starts at 136/143: its seven migrations are the misses
(`packages/app-parity/test/scaffold.test.ts:232` pins that).

`packages/app-parity/lib/scaffold.ts:385` skips every file whose role is `schema`,
and `:399` then writes `db/schema.ts` only. The other databases' dumps
(`db/<name>_schema.rb`), which `packages/app-parity/lib/schema.ts:343`
(`schemaTsFile`) pairs, are not written either.

Rails keeps each migration as `<version>_<name>.rb` or `<version>_<name>.<scope>.rb`
(`activerecord/lib/active_record/migration.rb:637`), in the directories of
`migrations_paths`.

## Acceptance criteria

- [ ] `scaffold` writes one trails migration per Ruby migration, at the path that
      `compareMigrations` in `schema.ts` pairs with it. A body it cannot
      translate throws `NotImplementedError("<ruby file>:<line>")`, as model
      methods do.
- [ ] `scaffold` writes the port's dump for each `db/<name>_schema.rb`, at the path
      `levels.schema.databases` gives.
- [ ] A scaffolded writebook scores 100% on `schema`, and the README sentence that
      says migrations are not written is removed.
- [ ] A file that exists is not changed, and `exclude` / `disabled` are honoured.
