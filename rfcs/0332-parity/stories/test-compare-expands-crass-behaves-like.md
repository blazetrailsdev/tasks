---
title: "test-compare: expand crass's shared_tests_for / behaves_like"
status: draft
updated: 2026-12-23
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

crass runs its 21 shared rule tests under two describes through its own helper
pair, not RSpec's:

- `vendor/crass/v1.0.10/test/support/common.rb:12-28` defines
  `shared_tests_for(desc, &block)`, which stores the block, and
  `behaves_like(desc)`, which `instance_eval`s it at the call site.
- `vendor/crass/v1.0.10/test/shared/parse_rules.rb:6` registers
  `'parsing a list of rules'`.
- `vendor/crass/v1.0.10/test/test_parse_rules.rb` and `test_parse_stylesheet.rb`
  call `behaves_like 'parsing a list of rules'`.

`packages/parity/lib/test-compare/extract-ruby-tests.rb:386` registers only
`shared_examples` / `shared_examples_for`, and `:795` expands only
`it_behaves_like` / `it_should_behave_like` / `include_examples`. So
`parity:test --package crass` reports 76/76 while 42 test runs are in neither
the numerator nor the denominator, and `test_parse_rules.rb` has no row at all.

trails#11762 ported the tests: `packages/html-sanitizer/test/crass/shared/parse-rules.ts`
exports `behavesLikeParsingAListOfRules(parse)`, called from
`test-parse-rules.test.ts` and `test-parse-stylesheet.test.ts`. Nothing gates
them today: deleting one leaves the comparison at 100%.

## Acceptance criteria

- [ ] The Ruby extractor registers `shared_tests_for` bodies and expands
      `behaves_like` at its call site, nested describes included.
- [ ] The TS side credits the examples in `shared/parse-rules.ts` to both calling
      files, without new rows in any skip or unported register.
- [ ] `parity:test --package crass` counts the 42 runs as matched and shows a row
      for `test_parse_rules.rb`; no other package's totals drop.
- [ ] An extractor test covers the pair and fails without the change.
