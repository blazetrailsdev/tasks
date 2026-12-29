---
title: "Readiness names a mounted app with the app's own acronyms"
status: in-progress
updated: 2026-12-29
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12042
claim: "2026-12-29T22:15:43Z"
assignee: "app-migration-readiness-mixed-shallow-nesting"
blocked-by: null
closed-reason: null
---

## Context

`app_name` in `packages/app-parity/lib/extract-rails-calls.rb` turns the class name of a mounted
app into its helper name with its own regular expressions. Rails calls
`ActiveSupport::Inflector.underscore(class_name).tr("/", "_")`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb:692`), which applies the
acronyms the app adds in `config/initializers/inflections.rb`. With
`inflect.acronym "GraphQL"`, `mount GraphQLApp => "/graphql"` is `graphql_app` in Rails and
`graph_ql_app` in the visitor, so a call to the real helper counts as an unknown method.

## Acceptance criteria

- A mounted class whose name holds an acronym from the app's `config/initializers/inflections.rb`
  gets the helper name Rails gives it.
- `packages/app-parity/test/cli.test.ts` covers it and fails without the change.
