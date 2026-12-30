---
title: "Readiness names apply the app's irregular and uncountable rules"
status: in-progress
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12056
claim: "2026-12-30T03:24:49Z"
assignee: "app-migration-readiness-names-apply-app-inflection-rules"
blocked-by: null
closed-reason: null
---

## Context

`Resolver#columns` and `#association` in `packages/app-parity/lib/readiness.ts` pluralize and
singularize with `@blazetrails/activesupport`'s default rules. They apply the acronyms of
`config/initializers/inflections.rb` (trails#12052) but not its `irregular`, `plural`, `singular` and
`uncountable` rules, which `AcronymVisitor` in `packages/app-parity/lib/extract-rails-calls.rb` skips.
Rails applies them all: `vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/methods.rb`
(`pluralize`, `singularize`, `apply_inflections`) over the rules
`vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/inflections.rb` registers. With
`inflect.uncountable "metadata_cache"` or `inflect.irregular "cactus", "cacti"`, the model's table is not
found, so its column methods count as undefined, and a `has_many` finds no model.

## Acceptance criteria

- In `--readiness`, the table and the associations of a model named by an app's `irregular` or
  `uncountable` rule resolve as in Rails, without changing the shared inflections of the process.
- `packages/app-parity/test/cli.test.ts` covers both and fails without the change.
