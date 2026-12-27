---
title: "ColumnDefinition has aliased_types"
status: draft
updated: 2026-12-27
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

Found by the per-owner status shipped in trails#11924. `parity:api` totals do not show it, because `TableDefinition#aliased_types` in the same file shares the name.

Rails defines `ColumnDefinition#aliased_types(name, fallback)`, public (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:108-110`): `"timestamp" == name ? :datetime : fallback`.

`ColumnDefinition` in `packages/activerecord/lib/connection-adapters/abstract/schema-definitions.ts:80-105` has `fetchCastType`, the method Rails defines next, and no `aliasedTypes`. `TableDefinition` has it at `:989`.

## Acceptance criteria

- [ ] `ColumnDefinition` has `aliasedTypes(name, fallback)` before `fetchCastType`, returning `"datetime"` for `"timestamp"` and `fallback` otherwise.
- [ ] A test covers both arms on a `ColumnDefinition`.
- [ ] `ColumnDefinition#aliased_types` no longer appears in `unportedOwners` for the file in the `parity:api` JSON.
