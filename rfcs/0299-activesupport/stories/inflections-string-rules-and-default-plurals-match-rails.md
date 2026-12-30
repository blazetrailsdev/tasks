---
title: "inflections-string-rules-and-default-plurals-match-rails"
status: draft
updated: 2026-12-30
rfc: "0299-activesupport"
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
closed-reason: null
---

## Context

Two deviations in `packages/activesupport/lib/inflector/inflections.ts`:

- `Inflections#plural` and `#singular` turn a String rule into `new RegExp(rule, "i")`. Rails stores the
  String (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/inflections.rb`, `plural` and
  `singular`), and `apply_inflections` passes it to `result.sub!(rule, replacement)`
  (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflector/methods.rb`), so it matches literally
  and with its case. Here `inflect.plural("a.c", "x")` also matches `abc`, and `inflect.plural("(", "x")`
  raises. `humanize` in `packages/activesupport/lib/inflector.ts` already handles a String rule.
- `loadDefaults` has `/(bu|mis|gas)s$/i`, where Rails has `/(bu)s$/i`
  (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/inflections.rb`).

`ruleOf` in `packages/app-parity/lib/inflections.ts` escapes a String rule itself because of the first.

## Acceptance criteria

- `InflectionRule.rule` is `RegExp | string`, and `applyInflections` substitutes a String rule literally.
- The default plural rules are those of Rails.
- `appInflector` in app-parity passes a String rule through as it is.
- A test covers a String rule with a RegExp character and one that differs only in case.
