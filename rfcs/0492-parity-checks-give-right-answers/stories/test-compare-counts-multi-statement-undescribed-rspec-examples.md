---
title: "parity:test: count undescribed RSpec examples with a multi-statement body"
status: draft
updated: 2026-12-27
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["parity", "omniauth-oauth2"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`parity:test` drops an RSpec example that has no description and more than one statement in its body. `generated_description` (`packages/parity/lib/test-compare/extract-ruby-tests.rb:992-996`) returns nil unless the body is a single expectation. `test-compare-counts-undescribed-rspec-examples` (trails#11797) covered the single-expectation forms only.

`vendor/omniauth-oauth2/v1.10.2/spec/omniauth/strategies/oauth2_spec.rb` has three such blocks: `:51` (`#request_phase`), `:287` (inside a loop over seven error classes) and `:318` ("successful case"). RSpec runs nine examples from them. All are ported (`packages/omniauth-oauth2/test/omniauth/strategies/oauth2.test.ts:82`, `:364`, `:380`), but `parity:test` reports 79/79 and lists the ports as "5 extra (TS only)", so deleting them would fail no gate.

## Acceptance criteria

- [ ] An undescribed example with a multi-statement body is extracted under a generated description, and two in one group stay separate rows.
- [ ] The three `oauth2_spec.rb` blocks are counted and matched, and `omniauth-oauth2` stays at 100% with no extras from them.
- [ ] Every other vendored RSpec suite is re-measured, and newly counted examples are ported or filed against their package.
- [ ] A case in the extractor's tests covers the form.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`pnpm parity:test --package omniauth-oauth2` reports 79/79 with 5 extra tests.
