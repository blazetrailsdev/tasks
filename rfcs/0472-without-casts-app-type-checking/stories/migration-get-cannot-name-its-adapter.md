---
title: "Migration.get cannot name its adapter, so t.jsonb fails tsc in a PG migration"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12007
claim: "2026-12-29T02:15:34Z"
assignee: "connects-to-is-synchronous-and-callable-from-a-class-body"
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trailmap#265 (`db/hub-migrate/20261210000009_create_ui_actions.ts`).

`Migration` is generic over its adapter, and `createTable`'s block is typed
`TableDefinitionOf<A>` (`packages/activerecord/lib/migration.ts:292`, `:375`). A
migration can never name `A`, though: `static get(version): typeof Migration`
(`migration.ts:967`) returns the default `Migration<DatabaseAdapter>`. So in a
PostgreSQL migration `t.jsonb("params")` fails `tsc` with "Property 'jsonb' does
not exist on type 'TableDefinition'". trailmap has to write
`t.column("params", "jsonb", …)`, as `parity_days` already does.

`Schema.define<PostgreSQLAdapter>` (trails#8812) solved this for the dumped schema
file. Migrations are the other half.

Expected shape: something like
`class CreateUiActions extends Migration.get<PostgreSQLAdapter>(8)`, and
`trails g migration` emits it for a PostgreSQL database, as the dumper does for
`define`.

## Acceptance criteria

- A migration can name its adapter through `Migration.get`, and `t.jsonb` (and the
  other PG column methods) typecheck in its `createTable` / `changeTable` blocks.
- The migration generator writes the adapter for a PostgreSQL database config.
- A typecheck test in activerecord covers a PG migration that uses `t.jsonb`.
