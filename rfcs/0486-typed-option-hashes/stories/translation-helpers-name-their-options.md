---
title: "t and l name the options I18n reads"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: view-helpers
packages: ["actionview", "i18n", "actionpack"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`translate` and `localize` in `packages/actionview/lib/helpers/translation-helper.ts:41,99`, the `t` and `l` of a view, take `{ ...options }: Record<string, unknown>`. The controller's `translate` and `localize` (`packages/actionpack/lib/abstract-controller/translation.ts:28,58`) name `default` at most. All four pass their hash to I18n.

`I18n.translate` and `I18n.localize` (`packages/i18n/lib/i18n.ts:136,221`) destructure some keys but are typed open, so there is no type to reuse yet.

From `vendor/i18n/v1.14.8/lib/i18n.rb`:

- `translate` takes `throw`, `raise` and `locale`. The backend reads the names in `RESERVED_KEYS`, among them `default`, `scope`, `separator`, `exception_handler`, `deep_interpolation` and `skip_interpolation`, and also `count`.
- `localize` takes `locale` and `format`. The backend also reads `default`.
- Any other key is a value to interpolate, so it belongs to the app.

The view helper also reads `default` and `raise` itself (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/translation_helper.rb`).

## Acceptance criteria

- `packages/i18n` exports one type for `I18n.translate` and one for `I18n.localize`, and those two methods take them. Keys that only I18n's backends set, such as `fallback_in_progress`, are left out.
- `t`, `l` and the controller's two methods take the same types. They are not copies.
- Both types stay open, whatever RFC question 1 decides, because other keys are interpolated.
- `default` takes what I18n takes: text, a key, a list of either, or any other value a translation can be.
- `packages/actionview/dx-tests/translation-options.test-d.ts` covers `t` with `count`, `default` and an interpolated key, and `l` with `format`. `raise: "yes"` is rejected.
- The `t` and `l` calls in the repo's `.tse` views compile with no edit, or the PR says which were wrong.
- No run-time change.
