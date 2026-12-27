---
title: "Models surface: match a superclass or flattened include, and check columns per table"
status: in-progress
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11919
claim: "2026-12-27T03:18:51Z"
assignee: "gem-registry-lists-vitest-matchers-spec-gems"
blocked-by: null
closed-reason: null
---

## Context

Running the `models` surface (trails#11891, `packages/app-parity/lib/models.ts`) over the Campfire port (`examples/chat` against `vendor/campfire/v1.5.13`) scores 111/114. Two of the three misses are correct ports that the surface reads wrongly, both in `vendor/campfire/v1.5.13/app/models/opengraph/metadata.rb`:

- `include ActiveModel::Model` (line 2) is `class Metadata extends Model` (`examples/chat/app/models/opengraph/metadata.ts:14`). `tsMacros` reads only `include(this, …)`, not the superclass.
- `include ActiveModel::Validations::Callbacks` (line 3) is `include(this, ValidationsCallbacks)`, the name `packages/activemodel/lib/index.ts:67` exports `ActiveModel::Validations::Callbacks` under. `isSameMacro` compares only the last segment (`Callbacks`), so it reports one missing and one extra.

A third false result is known but not hit by either app. `compareModels` builds one set of columns from every table of `db/schema.rb`, so a camelCase virtual attribute (`validates("authorName")` for `attr_accessor :author_name`) is reported missing when another table has an `author_name` column. Rails validates the model's own attributes (`validates(*attributes)`, `vendor/rails/v8.1.4.1/activemodel/lib/active_model/validations/validates.rb`).

## Acceptance criteria

- [ ] A Rails `include` whose port is the class's superclass matches it.
- [ ] An `include` of a nested Rails module matches the flattened name its trails package exports (`Validations::Callbacks` is `ValidationsCallbacks`).
- [ ] A validated name has to match a column exactly only when it is a column of the model's own table, or when that table cannot be told from source. The README sentence is updated.
- [ ] Tests cover each and fail on the current code. Writebook's score does not drop.
