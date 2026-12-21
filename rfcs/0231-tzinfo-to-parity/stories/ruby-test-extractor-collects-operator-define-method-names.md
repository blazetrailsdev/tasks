---
title: "ruby-test-extractor-collects-operator-define-method-names"
status: in-progress
updated: 2026-12-21
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11676
claim: "2026-12-21T16:31:02Z"
assignee: "tzinfo-with-offset-classes"
blocked-by: null
closed-reason: null
---

## Context

`vendor/tzinfo/v2.0.6/test/tc_country.rb:175-184` defines `define_method("test_=~_operator_matches_against_code")` and `define_method("test_=~_operator_returns_nil_when_regexp_does_not_match")`, and `tc_timezone.rb:1706-1715` defines the two matching `Timezone` tests. `packages/parity/lib/test-compare/extract-ruby-tests.rb` does not collect a `define_method` test whose literal name holds an operator, so `pnpm parity:test --package tzinfo` lists none of the four. trails#11224 moved the `Country` pair to `packages/tzinfo/test/country.trails.test.ts` and the `Timezone` pair to `packages/tzinfo/test/timezone.trails.test.ts`.

## Acceptance criteria

- [ ] The Ruby extractor collects `test_=~_*` names, matching `=~ operator matches against code` and its siblings.
- [ ] The two `Country` tests move back into `packages/tzinfo/test/country.test.ts` and the two `Timezone` tests into `timezone.test.ts`; both `.trails.test.ts` files lose them.
- [ ] `tc_country.rb` shows 0 Miss and 0 Extra, and `tc_timezone.rb` lists the `=~` pair as OK.
