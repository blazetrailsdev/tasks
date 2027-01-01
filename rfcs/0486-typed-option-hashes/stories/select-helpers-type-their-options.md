---
title: "Select and collection helpers name both of their option hashes"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: form-helper-pilot
packages: ["actionview"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

`select`, `collectionSelect`, `groupedCollectionSelect`, `timeZoneSelect`, `weekdaySelect`, `collectionRadioButtons` and `collectionCheckboxes` (`packages/actionview/lib/helpers/form-options-helper.ts`) take `options` and `htmlOptions`, both `Record<string, unknown>`. The same file declares the `FormBuilder` versions in a `declare module` block. `groupedOptionsForSelect` takes one hash, and `selectTag` is in `form-tag-helpers-type-their-options`.

The two hashes are different kinds. `htmlOptions` is an attribute hash. `options` is read and dropped: Rails reads the keys below and ignores the rest, so `{ class: "wide" }` there has no effect.

- all selects: `include_blank`, `prompt`, `selected`, `disabled`, `include_hidden`, `required`, `multiple`, `size` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tags/select_renderer.rb`), and the field keys from `tags/base.rb`;
- time zone: `default`, `model`; weekday: `index_as_value`, `day_format`, `beginning_of_week`;
- collections: `include_hidden`, `index`, `checked`, `selected`, `disabled`, `readonly` (`tags/collection_helpers.rb`);
- grouped options: `prompt`, `divider` (`form_options_helper.rb`).

`prompt` takes `true`, text, or a hash of translation options. `include_blank` takes a flag or text.

## Acceptance criteria

- Both parameters of each helper, and of its `FormBuilder` version, have a named type. The two share one declaration.
- `htmlOptions` uses `HtmlAttributes` plus `index` and `namespace`.
- `options` is open or closed as RFC question 1 settles it.
- `packages/actionview/dx-tests/form-options.test-d.ts` shows `includeBlank: "None"` accepted and `includeBlank: 5` rejected. If question 1 closes the type, `class` in `options` is rejected too.
- No run-time change.
