---
title: "devise-migration-templates-name-the-postgresql-adapter"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12023
claim: "2026-12-29T15:05:05Z"
assignee: "abstract-class-receiver-for-class-macros-callbacks-and-reflection"
blocked-by: null
closed-reason: null
---

## Context

trails#12007 lets a migration name its adapter, `Migration.get<PostgreSQLAdapter>(8.1)`, and makes the
ActiveRecord migration generator write that form for a TypeScript app on PostgreSQL (`adapterType`,
`packages/trailties/lib/generators/active-record/migration.ts`). Devise has templates of its own, and
they still write `Migration.get(…)`:

- `packages/devise/lib/generators/active-record/templates/migration.ts.tt:3`
- `packages/devise/lib/generators/active-record/templates/migration_existing.ts.tt`

On PostgreSQL the same generator writes the Trackable columns, commented out, as `t.inet(…)`
(`packages/devise/lib/generators/active-record/devise-generator.ts:112,128`, for
`lib/generators/active_record/devise_generator.rb:78-90`). In a TypeScript app, uncommenting them fails
`tsc`: `inet` is declared on the PostgreSQL `TableDefinition` only. Checked on trails#12007:
`t.inet("ip")` is rejected in a `Migration.get(8.1)` block and accepted in a
`Migration.get<PostgreSQLAdapter>(8.1)` block.

Depends on trails#12007 being merged.

## Acceptance criteria

- [ ] For a TypeScript app whose chosen database config is PostgreSQL, both devise templates write the
      `import type` for `PostgreSQLAdapter` and `Migration.get<PostgreSQLAdapter>(…)`. Other apps get
      today's output.
- [ ] The adapter is found by the migration generator's own `adapterType`, not by a second copy of it.
- [ ] A generator test covers a PostgreSQL config for both templates.
