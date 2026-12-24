---
title: "trails-i18n: port translation_spec, locale_files_spec and the two gem matchers"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-specs
packages: ["trails-i18n"]
deps: ["trails-i18n-locale-generator", "test-compare-reads-the-rails-i18n-specs"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-locale-specs"
blocked-by: null
---

## Context

RFC § Design 10. Upstream, in `vendor/rails-i18n/v8.1.2/`:

- `spec/unit/translation_spec.rb` (33 lines, 983 examples: 8 for each of 122 locales and
  7 for `es-419`)
- `spec/other/locale_files_spec.rb` (48 lines, 4 examples, 1 pending)
- `spec/unit/matchers/*.rb` (71 lines)
- `rails/test/lib/check_locales.rb` (63 lines): only what the spec calls

The i18n-spec matchers are in `packages/vitest-matchers/lib/i18n-spec/`, and
`packages/devise-i18n/test/locale-files.test.ts` uses them in the same way.

## Acceptance criteria

- [ ] `have_missing_particular_pluralization_keys` and
      `have_keys_for_restrict_dependent_destroy` are ported as this package's test
      support, with a failing case for each.
- [ ] All 983 translation examples pass over the shipped modules.
- [ ] "a locale file should have a corresponding pluralization file" is `it.fails`, as
      RSpec's `pending` expects a failure. The other three pass.
- [ ] Upper Sorbian is not reported as an orphan, because `iso-639-2` is counted.
- [ ] A translated `round_mode` makes the fourth example fail.
