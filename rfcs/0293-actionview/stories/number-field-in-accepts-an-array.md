---
title: "number-field-in-accepts-an-array"
status: draft
updated: 2027-01-01
rfc: "0293-actionview"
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

Ruby's number field calls only `min` and `max` on `in` / `within`, so any object that answers both works, an Array included: `number_field("post", "price", in: [1, 10])` renders `min="1" max="10"`.

- `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/tags/number_field.rb:10-12`
- `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_tag_helper.rb:953-955` (`number_field_tag`)

trails casts the value to a ruby-compat `Range` and calls `.min()`, which a JS array does not have, so an Array raises `TypeError` (read, not run):

- `packages/actionview/lib/helpers/tags/number-field.ts`, `render`
- `packages/actionview/lib/helpers/form-tag-helper.ts:353`, `numberFieldTag`

`NumberFieldOptions` in `packages/actionview/lib/helpers/form-helper.ts` therefore names only a `Range` for `in` and `within` (trails#12159). `min` and `max` for arrays are in `packages/ruby-compat/lib/comparable.ts:447,474`.

## Acceptance criteria

- `numberField`, `rangeField`, `numberFieldTag` and `rangeFieldTag` accept an Array for `in` and `within`, and render its smallest and largest element as `min` and `max`.
- `NumberFieldOptions` accepts an Array for both keys, with a case in `packages/actionview/dx-tests/form-options.test-d.ts`.
- A test that fails on the current code covers a form builder field and a `Tag` helper.
