---
title: "The opclass option of an index accepts one name for all its columns"
status: draft
updated: 2026-12-30
rfc: "0000-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The schema dumper writes
`t.index(["name"], { name: "authors_name", opclass: "gin_trgm_ops", using: "gin" })`. It
loads, but does not type-check:
`Type 'string' is not assignable to type 'Record<string, string>'`.
`AddIndexOptions.opclass`
(`packages/activerecord/lib/connection-adapters/abstract/schema-definitions.ts:354`) lacks
the form that Rails documents first
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_statements.rb:900`).
`order` and `length` beside it have both forms.

## Acceptance criteria

- [ ] `opclass` is `string | Record<string, string>` in `addIndex`, `t.index` and
      `references`' `index` option.
- [ ] A type test covers both forms.
- [ ] A dumped schema with a trigram index type-checks.
