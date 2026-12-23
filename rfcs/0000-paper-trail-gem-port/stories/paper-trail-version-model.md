---
title: "paper-trail: Version, VersionConcern and RecordHistory"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-attribute-serializers", "paper-trail-dummy-schema"]
deps-rfc: []
est-loc: 480
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

The `versions` model: associations, scopes, next / previous / index, `changeset`, and the
version limit check.

`reify` and the `where_*` methods in the same file belong to `paper-trail-reifier` and
`paper-trail-where-object-queries`; this story leaves them out rather than adding
stubs. Everything that queries is async (RFC § Design 2). The class has to exist before
`hasPaperTrail` can, because `ModelConfig` resolves it by name.

`version_limit` asks a model for its options only if the model answers them
(`:385-402`), so this story needs no versioned model.

`preceding` and `subsequent` compare by id for an integer primary key and by
`created_at` otherwise (`lib/paper_trail/version_concern.rb:165-240`).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/version_concern.rb` (404 lines, except `reify` and `where_*`)
- `lib/paper_trail/record_history.rb` (51 lines)
- `lib/paper_trail/frameworks/active_record.rb`, `frameworks/active_record/models/paper_trail/version.rb`

## Acceptance criteria

- [ ] The files are ported, less the methods named above and the `Compatibility` call, which comes with `paper-trail-trailtie-and-request-cleanup`. The version class is seated so that `"PaperTrail::Version"` resolves by name.
- [ ] An app class can include `VersionConcern` and set its own table.
- [ ] Tests create rows directly and cover each scope, `next`, `previous`, `index` and the sort order, with integer and with string primary keys.
- [ ] `changeset` answers a hash that can be read by string or symbol key, and `null` when there is no `object_changes` column (`:278-283`).
