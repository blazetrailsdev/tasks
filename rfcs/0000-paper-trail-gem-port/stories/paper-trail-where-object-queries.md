---
title: "paper-trail: whereObject, whereObjectChanges, From, To and whereAttributeChanges"
status: draft
updated: 2026-12-23
rfc: "0000-paper-trail-gem-port"
cluster: paper-trail-core
packages: []
deps: ["paper-trail-version-model"]
deps-rfc: []
est-loc: 440
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC § Design 6 has the table of column types. All five classes answer a relation and do
not query, so they are synchronous.

- An `object_changes_adapter` with the matching method replaces the query
  (`where_object_changes.rb:26-30`).
- The json arm of `where_object_changes` builds `ILIKE` patterns from
  `value.to_json`, escaped with `sanitizeSqlLike`
  (`packages/activerecord/lib/sanitization.ts:43`).
- `value.to_s` in the json arm of `where_object` must be Ruby's: a whole Float is
  `1.0`, not `1`.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail/queries/versions/*.rb` (5 files, 302 lines)
- `lib/paper_trail/version_concern.rb:71-163`
- `spec/support/custom_object_changes_adapter.rb`

## Acceptance criteria

- [ ] The five classes and the five `VersionConcern` methods are ported.
- [ ] Trails-only tests check the SQL of each arm on the database that has the column type.
- [ ] A `text` column raises `UnsupportedColumnType` with the gem's message, except in `whereObject`.
- [ ] A non-hash argument raises `ArgumentError`. The caller's hash is not changed.
- [ ] A value holding `%`, `_` or a quote matches only itself in the json arm.
