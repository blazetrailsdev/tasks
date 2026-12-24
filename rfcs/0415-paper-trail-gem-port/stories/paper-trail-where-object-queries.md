---
title: "paper-trail: whereObject, whereObjectChanges, From, To and whereAttributeChanges"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-dummy-models-core"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11779
claim: "2026-12-24T01:10:03Z"
assignee: "paper-trail-where-object-queries"
blocked-by: null
---

## Context

RFC § Design 6 has the table of column types. All five classes answer a relation and do
not query, so they are synchronous. The two test matchers built on them come here too.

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
- `lib/paper_trail/frameworks/rspec.rb:26-42` (`have_a_version_with`, `have_a_version_with_changes`)

## Acceptance criteria

- [ ] The five classes and the five `VersionConcern` methods are ported.
- [ ] Trails-only tests check the SQL of each arm on the database that has the column type.
- [ ] `haveAVersionWith` and `haveAVersionWithChanges` are added to `@blazetrails/paper-trail/vitest` as async matchers, and tested on a real model.
- [ ] A `text` column raises `UnsupportedColumnType` with the gem's message, except in `whereObject`.
- [ ] A non-hash argument raises `ArgumentError`. The caller's hash is not changed.
- [ ] In the json arm a `%`, `_` or quote in a value is matched literally, not as a pattern.
