---
title: "scaffold-keeps-ruby-parameters-and-literal-enums"
status: draft
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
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
- `MacroCall` in `extract-ruby-app.rb` reads `enum :theme, %w[ a b ].index_by(&:itself)`
  as `<non-literal>`, so the scaffolded `enum` throws as soon as its model loads.
  The labels are written out in the source and can be read. Every `enum` in
  `vendor/writebook/v1.2.9/app/models/` that uses this form is affected.
- `models` rows are only extracted under `app/models/`, so a concern in
  `app/controllers/concerns/` or `lib/` is scaffolded without its macros.
- `ScaffoldedFile#macro` writes one call per name, so
  `validates :first_name, :last_name, presence: true` becomes two calls where the
  Ruby has one.

## Acceptance criteria

- A scaffolded method, constructor or function has the Ruby method's parameters:
  camelCased, in order, with optional, splat, keyword and block parameters kept in
  the form `docs/ruby-ts-conventions.md` and CLAUDE.md give them.
- `index_by(&:itself)` on a literal array is read as the literal hash it returns,
  and the scaffolded `enum` loads without throwing.
- Macros of a concern outside `app/models/` are written to its scaffolded file.
- Names that one `validates` or `delegate` call lists together are written as one call.
- The scaffolded `vendor/writebook/v1.2.9` still typechecks, and stays at 100% on
  models and schema.
