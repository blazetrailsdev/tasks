---
title: "CheckConstraintDefinition has the validated? alias"
status: draft
updated: 2026-12-26
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails gives `CheckConstraintDefinition` an `alias validated? validate?`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:184-187`),
as it does `ForeignKeyDefinition` (`:159`).

`packages/activerecord/lib/connection-adapters/abstract/schema-definitions.ts` has
`isValidated` on `ForeignKeyDefinition` only (`:191`). `CheckConstraintDefinition` has
`isValidate` (`:250`) and no `isValidated`. `parity:api` does not report it, because it
keeps one row per file, seat and name.

## Acceptance criteria

- [ ] `CheckConstraintDefinition` has `isValidated`, answering as `isValidate` does, in the
      shape `ForeignKeyDefinition` uses.
- [ ] A test covers it with `validate: false` and with the option absent.
