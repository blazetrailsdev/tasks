---
title: "parity:test: count the examples in rails-i18n's specs"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-setup
packages: ["parity"]
deps: ["trails-i18n-package-setup", "test-compare-counts-undescribed-rspec-examples"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "test-compare-reads-the-rails-i18n-specs"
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
- **An undescribed example on another receiver.**
  `it { locale_file.should be_a_subset_of('rails/locale/en.yml') }`
  (`spec/unit/translation_spec.rb:16`). The other 14 cases in that file are
  `it { should … }` and `it { should_not … }`, which
  `test-compare-counts-undescribed-rspec-examples` (RFC 0332) adds. This story depends on
  it and names its case the same way.
- **Loops over numbers.** `[2, 3].each { |count| it "… #{count.inspect} …" }` is named with
  `"2"` where RSpec prints `2`. A list that contains a float or `nil` collapses into one
  case with an empty value.

Related, for another gem: `test-compare-expands-crass-behaves-like` (RFC 0332).

RFC 0332 is a package backlog, so its stories never enter the ready queue. The one this
depends on has to be started by hand.

## Acceptance criteria

- [ ] `parity:test` reports the "Real cases" column for `trails-i18n`: 1,342 in total.
- [ ] `#{count.inspect}` renders integers, floats, `nil` and strings as Ruby does.
- [ ] An extractor test covers each of the three causes and fails without the change.
- [ ] No other package's total drops. Any that rises is listed in the PR, and its new
      unmatched cases are filed against that package.

## Definition of done

Adding trails-i18n rows to a skip or unported register does not close this story.
