---
title: "test-compare: credit a shared helper whose describe titles interpolate its argument"
status: draft
updated: 2027-01-01
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["parity", "jwt"]
deps:
  - test-compare-expand-same-file-registering-functions
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/jwt/test/claims/numeric-spec.test.ts:7` ports `shared_examples_for 'a NumericDate claim' do |claim|` (`vendor/ruby-jwt/v3.3.2/spec/jwt/claims/numeric_spec.rb:4`) as `aNumericDateClaim(claim, subject)`. Six describes call it, as the six `it_should_behave_like` calls do: exp, iat and nbf under `#verify!`, and again under `use via ::JWT::Claims.verify_payload!`.

`pnpm parity:comparison --package jwt` credits the helper's tests once, not once per call. The row for `claims/numeric_spec.rb` is 7 wrong describe and 35 missing of 42, so jwt reports 617/652 although every example is ported and runs. These are the only 35 missing tests in the package. They predate the v3.3.2 bump (trails#12146).

Checked in trails#12146's worktree: giving the six call sites braces (`() => { aNumericDateClaim("exp", subject); }`) in place of the expression-bodied arrow changes nothing. The likely cause is that `aNumericDateClaim` is declared in the same file: a same-file function that registers `it`s is not expanded at its call sites, which `test-compare-expand-same-file-registering-functions` fixes. What may be left after that is that the describe titles inside the helper are template literals on its parameter (`` `when ${claim} payload is an integer` ``), and that it takes a second, callback argument.

`test-compare-credits-parameterised-shared-helpers` (trails#11217) and `test-compare-shared-example-nested-contexts` (trails#11234) are done and did not cover this shape. Shared tests are credited around `packages/parity/lib/test-compare/compare.ts:1590`.

## Acceptance criteria

- [ ] `claims/numeric_spec.rb` is credited 42 of 42, each test under its own claim's describe, with no wrong-describe row.
- [ ] The fix is in the test comparison. `numeric-spec.test.ts` and its test names do not change.
- [ ] A test in `packages/parity/test/test-compare/` covers a helper whose describe titles interpolate its parameter, called from several describes.
- [ ] No other package loses a matched test.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`pnpm parity:test --package jwt` reports 617/652 with 7 wrong describes. `test-compare-expand-same-file-registering-functions` comes first. Measure again after it: only what it leaves is in scope here. If it leaves nothing, this story adds the test and closes.
