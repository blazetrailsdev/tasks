---
title: "paper-trail: json, jsonb, array and encryption specs on PostgreSQL"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-text-query-specs"]
deps-rfc: []
est-loc: 480
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:13Z"
assignee: "paper-trail-json-column-specs"
blocked-by: null
---

## Context

These run on PostgreSQL only and are most of the 71 extra examples there. They cover the
json and jsonb arms of every query, and encrypted attributes stored in each column type
(`packages/activerecord/lib/encryption/encryptable-record.ts:43`).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/models/json_version_spec.rb` (131 lines)
- `spec/models/fruit_spec.rb` (55 lines, 6 examples)
- `spec/models/vegetable_spec.rb` (43 lines, 5 examples)
- `spec/support/shared_examples/active_record_encryption.rb` (56 lines)
- `spec/paper_trail/attribute_serializers/object_attribute_spec.rb` (45 lines, 4 examples)

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on PostgreSQL, and is gated the way upstream gates it elsewhere.
- [ ] The shared query examples run against `JsonVersion` and `JsonbVersion`.
- [ ] An encrypted attribute is never stored in plain text in `object` or `object_changes`.
