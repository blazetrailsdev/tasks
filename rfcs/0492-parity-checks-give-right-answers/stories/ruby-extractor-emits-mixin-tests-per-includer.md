---
title: "Ruby test extractor: emit mixin module tests once per including class"
status: claimed
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["parity", "activerecord"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

MRI runs a test module's `test_*` methods once for each class that includes it.
`flush_collected_modules` in `packages/parity/lib/test-compare/extract-ruby-tests.rb:755-765` emits them
once, with no class name, so the comparer matches them to the first including class and the rest are
never compared.

The example is `ActiveRecord::DelegationTests`
(`activerecord/test/cases/relation/delegation_test.rb`), included by `DelegationAssociationTest`,
`DelegationRelationTest` and `DelegationRecordsTest`. The port now runs it under all three names
(`packages/activerecord/test/cases/relation/delegation.test.ts:82-100`), so only the tooling is left.

## Acceptance criteria

- The extractor emits a module's tests once per including class in the file, under that class's
  describe path.
- The comparer matches per class. Every package's `parity:test` is measured before and after, and a
  package whose `extra` or `missing` moves has its TS twin converged in the same change.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`flush_collected_modules` (now `extract-ruby-tests.rb:763`) still emits each test once, with no class.
