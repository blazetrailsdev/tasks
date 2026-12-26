---
title: "wire-primary-key-attribute-method-and-load-schema-monitor"
status: draft
updated: 2026-12-26
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:dead` reports two activerecord functions that nothing exports or names:

- `attributeMethod` (`packages/activerecord/lib/attribute-methods/primary-key.ts:279`), for `attribute_method?` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/primary_key.rb:61`), which is `attr_name == "id" || super`. The trails body compares with the primary key, so it is also not the Rails rule, and the live `isAttributeMethod` lacks the `"id"` arm.
- `initializeLoadSchemaMonitor` (`packages/activerecord/lib/model-schema.ts:749`), for `initialize_load_schema_monitor` (`model_schema.rb:565`), an empty body where Rails seats a `Monitor`.

## Acceptance criteria

- `attribute_method?` answers `true` for `"id"` on a model whose primary key has another name, with a test that fails before the change.
- `initializeLoadSchemaMonitor` seats the monitor and its Rails callers reach it, or it is deleted with the omission receipted where Rails calls it.
- `activerecord.unwired` in `packages/activerecord/parity/dead-port-mark.json` is gone.
