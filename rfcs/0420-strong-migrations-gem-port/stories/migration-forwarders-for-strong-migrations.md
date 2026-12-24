---
title: "Migration forwards six more PostgreSQL statements"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-framework
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 130
priority: null
pr: trails#11811
claim: "2026-12-24T18:27:56Z"
assignee: "migration-forwarders-for-strong-migrations"
blocked-by: null
---

## Context

RFC § Design 2. In Rails, `Migration#method_missing` forwards any connection method
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/migration.rb:1049-1063`). trails
has a typed forwarder per method (`packages/activerecord/lib/migration.ts:382-976`), and
`packages/activerecord/CLAUDE.md` § "Records are not Proxies" rules that they stay.

These six have none, so calling one in a migration raises a `TypeError`:

- `renameSchema`, `addExclusionConstraint`, `removeExclusionConstraint`
  (`packages/activerecord/lib/connection-adapters/postgresql/schema-statements.ts`)
- `beginDbTransaction`, `commitDbTransaction`
  (`connection-adapters/postgresql/database-statements.ts:153`, `:172`)
- `addEnumValue` (`connection-adapters/postgresql-adapter.ts`)

Probed: `this.methodMissing("addExclusionConstraint", …)` and both transaction calls
already work, so only the forwarders are missing.

## Acceptance criteria

- [ ] Each of the six has a forwarder that calls `this.methodMissing` under its own name, with the connection method's parameter types.
- [ ] A PostgreSQL migration using each one runs, and is announced by `say_with_time` as the others are.
- [ ] `addExclusionConstraint` in a `change` migration is reversed on the way down.
- [ ] `pnpm parity:api:extra:gate` is green. If the six raise the count, each has the same receipt the existing forwarders rely on.
