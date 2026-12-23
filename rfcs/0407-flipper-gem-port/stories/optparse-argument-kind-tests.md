---
title: "optparse-argument-kind-tests"
status: closed
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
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
closed-reason: "FALSIFIED: the tests did not need a separate PR. The operator approved the extra lines, so trails#11758 ports all of them except test_conv and test_pattern, which are optparse-regexp-argument."
---

## Context

trails#11758 ported `OptionParser`'s argument switches
(`packages/ruby-compat/lib/optparse.ts`, `RequiredArgument`, `OptionalArgument`,
`PlacedArgument`, `NoArgument`; `vendor/ruby/v3.3.11/lib/optparse.rb:703-790`)
and ran out of room under the 1,000-line PR ceiling for the MRI tests below.
None of them needs an unported feature. All were ported and passed locally
against that PR's code, so this is a test-only change.

## Acceptance criteria

- `packages/ruby-compat/test/optparse.test.ts` ports, by name, from `vendor/ruby/v3.3.11/test/optparse/`:
  - `test_optarg.rb`: short, abbrev, long, hyphenize
  - `test_placearg.rb`: short, abbrev, long, hyphenize
  - `test_noarg.rb` (Def1, Def2): short, abbrev, long, ambiguous, hyphenize
  - `test_reqarg.rb`: the Def1, Def2 and Def3 variants beside the existing Def4
  - `test_acceptable.rb`: `test_float`
  - `test_summary.rb`: `test_very_long_without_short`
- `test_placearg.rb` `test_conv` and `test_reqarg.rb` `test_pattern` are ported with a Regexp argument to `OptionParser#on` (`optparse.rb` `make_switch`), or that gap is filed.
