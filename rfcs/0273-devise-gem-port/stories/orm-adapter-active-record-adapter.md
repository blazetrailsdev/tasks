---
title: "orm_adapter: port OrmAdapter::ActiveRecord and its shared example app spec"
status: in-progress
updated: 2026-12-08
rfc: "0273-devise-gem-port"
cluster: orm-adapter
packages: ["orm-adapter"]
deps: [orm-adapter-package-and-base]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11267
claim: "2026-12-08T19:30:35Z"
assignee: "devise-module-config-and-orm"
blocked-by: null
closed-reason: null
---

## Context

`lib/orm_adapter/adapters/active_record.rb` (82 lines: `get`, `get!`,
`find_first`, `find_all`, `create!`, `destroy`, `order_clause`,
`conditions_to_fields`), included into `ActiveRecord::Base` via
`to_adapter`. Specs: `spec/orm_adapter/adapters/active_record_spec.rb`
(62) running `spec/orm_adapter/example_app_shared.rb` (242). The spec
creates its own `users` / `notes` tables in-file; mirror that schema as the
gem's own test schema.

## Acceptance criteria

- Adapter ported; finders are async as trails' relation readers are.
- Both spec files ported; all examples pass on sqlite (and CI's PG/MariaDB lanes).
- `parity:api` for orm-adapter at 100% less the Mongoid / MongoMapper /
  DataMapper adapter rows (RFC Open question 2).
