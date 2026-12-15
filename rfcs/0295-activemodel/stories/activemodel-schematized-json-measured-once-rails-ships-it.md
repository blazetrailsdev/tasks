---
title: "activemodel-schematized-json-measured-once-rails-ships-it"
status: closed
updated: 2026-12-15
rfc: "0295-activemodel"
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
closed-reason: "FALSIFIED: operator ruling 2026-12-15, no Rails 8.2 in trails; has_json removed in trails#11480"
---

## Context

`packages/activemodel/lib/schematized-json.ts` ports `ActiveModel::SchematizedJson`
(`has_json`, `has_delegated_json`, `DataAccessor`) from Rails main,
`vendor/rails-main/8b06b0eb98315cbbd6d7f526112cd8d909ff787c/activemodel/lib/active_model/schematized_json.rb:35-124`,
for Campfire's `Account` (`vendor/campfire/v1.5.13/app/models/account.rb`). Its include in `API`
follows `api.rb:71` on Rails main. Rails v8.1.4.1, the source `parity:api` compares activemodel
against, has no `schematized_json.rb`, so the module's exports carry
`@noRailsEquivalent CONVERGEABLE` receipts naming this story, and its test
(`packages/activemodel/test/schematized-json.test.ts`, ported from
`activemodel/test/cases/schematized_json_test.rb`) is unmatched.

## Acceptance criteria

- Once `vendor/rails` moves to a release that ships `schematized_json.rb`, the receipts are removed,
  the file is measured by `parity:api` and its test by `parity:test`, and citations move from
  `vendor/rails-main/` to the release.
