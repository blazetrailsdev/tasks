---
title: "paper-trail: port the shared query examples and the Version specs"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-specs
packages: ["paper-trail"]
deps: ["paper-trail-where-object-queries", "paper-trail-dummy-models-rest"]
deps-rfc: []
est-loc: 640
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:49Z"
assignee: "paper-trail-text-query-specs"
blocked-by: null
---

## Context

The shared examples run once per version class, so this story ports them with the `text`
arm and `paper-trail-json-column-specs` reuses them. `parity:test` reads shared examples
(`packages/parity/lib/test-compare/extract-ruby-tests.rb`).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `spec/support/shared_examples/queries.rb` (408 lines, 19 examples on `text`)
- `spec/models/version_spec.rb` (142 lines, 11 examples)
- `spec/paper_trail/version_spec.rb` (98 lines, 8 examples)
- `spec/support/pt_arel_helpers.rb`

## Acceptance criteria

- [ ] Every spec file above is ported under its upstream test names and passes on SQLite, PostgreSQL and MariaDB.
- [ ] The shared examples take the version class and column type, so the json and jsonb runs need no copy.
