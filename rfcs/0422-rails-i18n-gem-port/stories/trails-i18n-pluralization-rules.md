---
title: "trails-i18n: port the 19 plural rules"
status: in-progress
updated: 2026-12-24
rfc: "0422-rails-i18n-gem-port"
cluster: trails-i18n-core
packages: ["trails-i18n"]
deps: ["trails-i18n-package-setup", "big-decimal-modulo-and-round-mode-check"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11797
claim: "2026-12-24T15:42:03Z"
assignee: "trails-i18n-pluralization-rules"
blocked-by: null
---

## Context

RFC § Design 4. **Part of the smallest useful slice.** Upstream files, in
`vendor/rails-i18n/v8.1.2/lib/rails_i18n/`:

- `common_pluralizations/*.rb` (9 files, 247 lines): `EastSlavic`, `OneFewOther`,
  `OneOther`, `OneTwoOther`, `OneUptoTwoOther`, `OneWithZeroOther`, `Other`, `Romanian`,
  `WestSlavic`, each with `rule` and `with_locale`
- `pluralization.rb` (176 lines): `Arabic`, `ScottishGaelic`, `UpperSorbian`,
  `Icelandic`, `Lithuanian`, `Latvian`, `Macedonian`, `Polish`, `Slovenian`, `Welsh`,
  each with `rule`

`packages/i18n/lib/backend/pluralization.ts:34-45` calls the rule with the count and
looks its answer up as a key, so a rule returns a Symbol with its colon.

## Acceptance criteria

- [ ] All 19 modules are ported branch for branch under their upstream names.
      `withLocale("ru")` answers `{ ru: { i18n: { plural: { keys, rule } } } }`, with
      `keys` as `":one"` and so on.
- [ ] No rule uses `Intl.PluralRules` or a plain `%`.
- [ ] A test covers every rule with each of these counts, as values read from Ruby:
      -1, -2, -5, -11, -21, 0, 1, 1.5, 0.21, 0.11, 1.21, -1.5, 1e-7, a `bigint`, a
      `BigDecimal`, a `Rational`, `null` and `"1"`. Among them:
  - `EastSlavic`: -1 is `:many`, 1.5 is `:other`
  - `OneFewOther`: 0.21 and 1e-7 are `:one`, 0.11 is `:other`
  - `OneUptoTwoOther`: 1.5 is `:one`, -1 is `:other`
  - `Lithuanian`: -1 is `:few`
  - `ScottishGaelic`: 1.5 is `:one`
