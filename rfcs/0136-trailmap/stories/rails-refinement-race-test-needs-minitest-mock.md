---
title: "rails: RfcRefinementsTest race test errors with undefined method stub (minitest/mock not required)"
status: in-progress
updated: 2026-11-29
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trailmap#219
claim: "2026-11-29T03:28:25Z"
assignee: "activestorage-root-import-before-engine-memoizes-unprefixed-blob-table"
blocked-by: null
closed-reason: null
---

## Context

`rails/test/controllers/rfc_refinements_test.rb:146` ("answers the winner's id
for a report that loses the race to the unique index") calls
`RfcRefinement.stub(...)` and errors with `NoMethodError: undefined method
'stub' for class RfcRefinement` when the file runs on its own
(`bin/rails test test/controllers/rfc_refinements_test.rb`). `Object#stub`
comes from `minitest/mock`, which only `test/support/stand_in_ringo.rb` and
`test/initializers/sentry_test.rb` require, so the test passes or fails
depending on which files load first. Seen during trailmap#215.

## Acceptance criteria

- `rfc_refinements_test.rb` requires `minitest/mock` (or `test_helper.rb` does,
  for every test) and passes when run alone.
