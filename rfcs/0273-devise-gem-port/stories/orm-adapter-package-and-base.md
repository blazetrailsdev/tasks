---
title: "Vendor orm_adapter 0.5.0, create @blazetrails/orm-adapter and port OrmAdapter::Base"
status: in-progress
updated: 2026-12-07
rfc: "0273-devise-gem-port"
cluster: orm-adapter
packages: ["orm-adapter"]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11243
claim: "2026-12-07T19:46:37Z"
assignee: "orm-adapter-package-and-base"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1. orm_adapter has no tags past `v0.5.0`
(SHA `93a6383012c81df718f424af50feca5478aa10c2`). Files:
`lib/orm_adapter.rb` (14), `lib/orm_adapter/base.rb` (127),
`lib/orm_adapter/to_adapter.rb` (7), `version.rb`. Specs:
`spec/orm_adapter_spec.rb`, `spec/orm_adapter/base_spec.rb`.

## Acceptance criteria

- Vendor entry, package `@blazetrails/orm-adapter` (published, depending
  on `@blazetrails/activerecord`), registered and parity-enrolled as in
  `devise-vendor-and-package-setup`.
- `OrmAdapter`, `OrmAdapter::Base` (`inherited` registration through an
  own-property memo guard per CLAUDE.md, "`inherited` is deferred"),
  `OrmAdapter::ToAdapter` ported.
- `orm_adapter_spec.rb` and `base_spec.rb` ported and passing.
