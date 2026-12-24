---
title: "paper-trail: per-attribute serializers, enums and PostgreSQL arrays"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-package-setup"]
deps-rfc: []
est-loc: 240
priority: null
pr: trails#11779
claim: "2026-12-24T01:08:49Z"
assignee: "paper-trail-attribute-serializers"
blocked-by: null
---

## Context

These turn attribute values into what is stored and back, through each attribute's own
type, so enums and encrypted attributes come out right.

- `typeForAttribute` (`packages/activemodel/lib/attribute-registration.ts:177`),
  `definedEnums` (`packages/activerecord/lib/enum.ts:233`).
- PostgreSQL arrays: `OID.Array`
  (`packages/activerecord/lib/connection-adapters/postgresql/oid/array.ts:21`).

`ObjectAttribute` and `ObjectChangesAttribute` ask `Model.paperTrail` for the version
class (`object_attribute.rb:44`, `object_changes_attribute.rb:47`), so they come with
`paper-trail-model-config`.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/attribute_serializers/attribute_serializer_factory.rb` (41 lines)
- `lib/paper_trail/attribute_serializers/cast_attribute_serializer.rb` (51 lines)
- `lib/paper_trail/type_serializers/postgres_array_serializer.rb` (35 lines)
- `spec/paper_trail/type_serializers/postgres_array_serializer_spec.rb` (3 examples)

## Acceptance criteria

- [ ] The three files are ported, and the spec passes.
- [ ] A trails-only test covers an enum in both directions, including an old row that stored the label instead of the number.
- [ ] A PostgreSQL array round-trips with nulls and nested arrays.
