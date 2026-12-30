---
title: "app-migration-readiness-table-names-apply-app-acronyms"
status: in-progress
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12052
claim: "2026-12-30T01:47:32Z"
assignee: "app-migration-readiness-table-names-apply-app-acronyms"
blocked-by: null
closed-reason: null
---

## Context

`underscore` in `packages/app-parity/lib/readiness.ts` turns a model name into its table name with
its own regular expressions, and `camelize` there does the reverse for an association. Rails uses
`ActiveSupport::Inflector`, which applies the acronyms the app adds in
`config/initializers/inflections.rb`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/methods.rb:99-107`). With
`inflect.acronym "GraphQL"`, the table of `GraphQLToken` is `graphql_tokens` in Rails and
`graph_ql_tokens` here, so the model's column methods count as unknown, and `has_many :graphql_tokens`
finds no model.

`AcronymVisitor` in `packages/app-parity/lib/extract-rails-calls.rb` already reads the app's
acronyms, for the helper names of mounted apps.

## Acceptance criteria

- In `--readiness`, the table and the associations of a model whose name holds an app acronym
  resolve as in Rails.
- `packages/app-parity/test/cli.test.ts` covers both and fails without the change.
