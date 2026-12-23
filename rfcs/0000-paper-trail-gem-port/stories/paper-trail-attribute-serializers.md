---
title: "paper-trail: attribute serializers, enums and PostgreSQL arrays"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-serializers"]
deps-rfc: []
est-loc: 330
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

These turn attribute values into what is stored and back, through each attribute's own
type, so enums and encrypted attributes come out right.

- `typeForAttribute` (`packages/activemodel/lib/attribute-registration.ts:177`),
  `definedEnums` (`packages/activerecord/lib/enum.ts:233`).
- PostgreSQL arrays: `OID.Array`
  (`packages/activerecord/lib/connection-adapters/postgresql/oid/array.ts:21`).
- `object_attribute_spec.rb` has a PostgreSQL-only arm.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/attribute_serializers/*.rb` (4 files, 191 lines)
- `lib/paper_trail/type_serializers/postgres_array_serializer.rb` (35 lines)
- `spec/paper_trail/type_serializers/postgres_array_serializer_spec.rb` (3 examples)
- `spec/paper_trail/attribute_serializers/object_attribute_spec.rb` (4 examples)

## Acceptance criteria

- [ ] The five files are ported.
- [ ] The array serializer spec passes. `object_attribute_spec.rb` needs `PostgresUser` and is ported in `paper-trail-json-column-specs`.
- [ ] A trails-only test covers an enum in both directions, including an old row that stored the label instead of the number.
- [ ] A PostgreSQL array round-trips with nulls and nested arrays.
