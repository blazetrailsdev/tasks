---
title: "parity:test: count the examples in rails-i18n's specs"
status: draft
updated: 2026-12-23
rfc: "0000-rails-i18n-gem-port"
cluster: rails-i18n-setup
packages: ["parity"]
deps: ["rails-i18n-package-setup"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC § Design 10. `packages/parity/lib/test-compare/extract-ruby-tests.rb` was run on the
gem's five spec files. It misses most of them, so `parity:test` would report 100% over a
fraction of the suite:

| Spec                      | Counted today | Real cases |
| ------------------------- | ------------: | ---------: |
| `pluralization_spec.rb`   |           187 |      1,265 |
| `transliteration_spec.rb` |             5 |         54 |
| `translation_spec.rb`     |             0 |         15 |
| `ordinals_spec.rb`        |             4 |          4 |
| `locale_files_spec.rb`    |             4 |          4 |

`translation_spec.rb` has 15 cases in the source; its loop over 122 files makes them 983
examples at run time.

The causes:

- **Shared examples in another directory.** They are in `spec/unit/pluralization/` and
  `spec/unit/transliteration/`. `package_test_files` (`:3238`) collects only spec file
  names, and the shared pass (`:3313`) only a directory called `shared`.
- **`it { should be_parseable }`.** `generated_description` (`:911`) names only
  `is_expected` and `expect(...)` bodies, so an example with `should` or
  `locale_file.should` is dropped.
- **Loops over numbers.** `[2, 3].each { |count| it "… #{count.inspect} …" }` is named with
  `"2"` where RSpec prints `2`. A list that contains a float or `nil` collapses into one
  case with an empty value.

Related, for another gem: `test-compare-expands-crass-behaves-like` (RFC 0332).

## Acceptance criteria

- [ ] `parity:test` reports the "Real cases" column for `rails-i18n`: 1,342 in total.
- [ ] `#{count.inspect}` renders integers, floats, `nil` and strings as Ruby does.
- [ ] An extractor test covers each of the three causes and fails without the change.
- [ ] No other package's total drops. Any that rises is listed in the PR, and its new
      unmatched cases are filed against that package.

## Definition of done

Adding rails-i18n rows to a skip or unported register does not close this story.
