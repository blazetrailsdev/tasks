---
title: "parity: TS isAssertionCallee matches Ruby assertion_method? (bare expect only)"
status: ready
updated: 2027-01-01
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["app-parity", "builder", "msgpack", "omniauth", "parity"]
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

The Ruby test extractor's `assertion_method?` (`packages/parity/lib/test-compare/extract-ruby-tests.rb:143-147`) counts only a bare `expect` (plus `expects`, `expect_any_instance_of`), so a same-file helper like `expect_invalid_host` (`vendor/omniauth/v2.4.2/spec/omniauth/strategy/hosts_spec.rb`) is folded as a `def`. Its TS twin `isAssertionCallee` (`packages/app-parity/lib/test-compare/extract-ts-core.ts:38-41`) matches `/^expect[A-Z]/`, so the ported `expectInvalidHost` counts as one assertion and is never folded. trails#11582 worked around it with a `NON_ASSERTION_TRAILS_HELPERS` entry.

Measured on trails#11582: aligning the TS predicate with Ruby moved the repo totals from 7/7 to 2/12 count/kind mismatches; the new kind rows are builder `test_eventbuilder.rb` (`def expect` vs TS `expectEvent`) and one in msgpack.

## Acceptance criteria

- [ ] `isAssertionCallee` matches Ruby's `assertion_method?` (bare `expect`, `expectAnyInstanceOf`, `assert*`/`refute*`, `must*`/`wont*`).
- [ ] The builder and msgpack kind rows it surfaces are converged in their tests.
- [ ] `expectInvalidHost` is removed from `NON_ASSERTION_TRAILS_HELPERS`.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`isAssertionCallee` still matches `/^expect[A-Z]/`, where `assertion_method?` takes a bare `expect`. The workaround for `expectInvalidHost` is still in place.
