---
title: "scaffold-keeps-ruby-parameters-and-literal-enums"
status: in-progress
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11919
claim: "2026-12-27T03:18:51Z"
assignee: "gem-registry-lists-vitest-matchers-spec-gems"
blocked-by: null
closed-reason: null
---

## Context

`trails-parity scaffold` (`packages/app-parity/lib/scaffold.ts`) shipped with the
smallest output that meets its acceptance criteria. It leaves four gaps:

- `ScaffoldedFile#members` and `#functions` write every stub as
  `name(..._args: unknown[]): never`. The Ruby parameters are not extracted:
  `visit_def_node` in `packages/app-parity/lib/extract-ruby-app.rb` records the
  owner, name and line only. CLAUDE.md asks a port to keep the Rails identifiers,
  order and defaults of parameters, so each stub has to be retyped from the Ruby.
- `models` rows are only extracted under `app/models/`, so a concern in
  `app/controllers/concerns/` or `lib/` is scaffolded without its macros.
- `ScaffoldedFile#macro` writes one call per name, so
  `validates :first_name, :last_name, presence: true` becomes two calls where the
  Ruby has one.
- `MacroCall#literal` reads a regexp or range literal (`format: { with: /x/ }`,
  `length: { in: 1..3 }`) as `<non-literal>`, so the scaffolded model throws when it
  loads, though the value is written out in the source.

## Acceptance criteria

- A regexp literal is written as the equivalent JS regexp and a range literal as a
  `Range`, and a model that uses one loads. A regexp with no JS equivalent stays a
  value that throws.
- A scaffolded method, constructor or function has the Ruby method's parameters:
  camelCased, in order, with optional, splat, keyword and block parameters kept in
  the form `docs/ruby-ts-conventions.md` and CLAUDE.md give them.
- Macros of a concern outside `app/models/` are written to its scaffolded file.
- Names that one `validates` or `delegate` call lists together are written as one call.
- `packages/app-parity/test/scaffold.test.ts` scaffolds and loads a class with no
  superclass that includes `ActiveModel::Model` and calls `validates`
  (`activemodel/lib/active_model/model.rb`). trails#11903 dropped that fixture for
  size and kept only the `Struct.new` one.
- The scaffolded `vendor/writebook/v1.2.9` still typechecks, and stays at 100% on
  models and schema.
