---
title: "app-parity-model-tables-apply-app-acronyms"
status: in-progress
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12056
claim: "2026-12-30T03:24:49Z"
assignee: "app-migration-readiness-names-apply-app-inflection-rules"
blocked-by: null
closed-reason: null
---

## Context

`modelColumns` in `packages/app-parity/lib/models.ts` names a model's table with
`underscore(name)` and no acronyms, so the `models` level does not follow
`config/initializers/inflections.rb`. Rails names the table with
`ActiveSupport::Inflector#underscore`, which applies the acronyms the app adds
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/methods.rb:99-107`).
With `inflect.acronym "GraphQL"`, the table of `GraphQLToken` is `graphql_tokens`; here it is
`graph_ql_tokens`, which the schema does not hold, so the model's columns fall back to those of
every table.

`underscore` in `packages/app-parity/lib/readiness.ts` already takes the acronyms, and
`--readiness` passes them. `readCalls` in `packages/app-parity/lib/app-compare.ts` reads them with
`extract-rails-calls.rb`, but `compareModels` runs without `readCalls`, so it does not have them.

## Acceptance criteria

- The columns of a model whose name holds an app acronym are those of its own table in the
  `models` level.
- `packages/app-parity/test/models.test.ts` or `cli.test.ts` covers it and fails without the change.
