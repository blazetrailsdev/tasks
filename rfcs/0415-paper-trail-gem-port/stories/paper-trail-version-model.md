---
title: "paper-trail: Version, VersionConcern and RecordHistory"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-config-and-request-store", "paper-trail-dummy-schema"]
deps-rfc: []
est-loc: 430
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:58Z"
assignee: "paper-trail-version-model"
blocked-by: null
---

## Context

The `versions` model: associations, scopes, next / previous / index, and the version
limit check.

Three parts of `version_concern.rb` belong to later stories, and this one leaves them out
rather than adding stubs: `changeset` and its helpers (`:278-281`, `:315-363`) to
`paper-trail-model-config`, `reify` to `paper-trail-reifier`, and the `where_*` methods to
`paper-trail-where-object-queries`.

Everything that queries is async (RFC § Design 2). The class has to exist before
`hasPaperTrail` can, because `ModelConfig` resolves it by name.

`version_limit` asks a model for its options only if the model answers them
(`:385-402`), so this story needs no versioned model.

`preceding` and `subsequent` compare by id for an integer primary key and by
`created_at` otherwise (`lib/paper_trail/version_concern.rb:165-240`).

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/version_concern.rb` (404 lines, except `changeset`, `reify` and `where_*`)
- `lib/paper_trail/record_history.rb` (51 lines)
- `lib/paper_trail/frameworks/active_record/models/paper_trail/version.rb`

## Acceptance criteria

- [ ] The files are ported, less the methods named above. The version class is seated so that `"PaperTrail::Version"` resolves by name.
- [ ] An app class can include `VersionConcern` and set its own table.
- [ ] Tests create rows directly and cover each scope, `next`, `previous`, `index` and the sort order, with integer and with string primary keys.
