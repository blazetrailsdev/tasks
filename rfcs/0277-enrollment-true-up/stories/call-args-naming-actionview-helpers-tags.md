---
title: "actionview helpers/tags/* spell Rails' argument identifiers"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "actionview"
  - "parity"
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11186
claim: "2026-12-06T10:24:21Z"
assignee: "call-args-naming-actionview-helpers"
blocked-by: null
closed-reason: null
---

## Context

Found by the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`): with every package in `enrollment.callArgsNaming` (`parity.config.ts`, read by `packages/parity/lib/api-compare/lint-call-args.ts:111`), `pnpm parity:api:calls:args` reports these naming rows (`unreceipted <pkg> <file> <tsMethod> <rubyCall> (<identifier>)`), measured at trails `9265476771`:

```text
unreceipted  actionview  helpers/tags/base.ts  constructor  retrieve_autoindex  (preMatch)
unreceipted  actionview  helpers/tags/base.ts  tagName  field_name  (objectName)
unreceipted  actionview  helpers/tags/base.ts  tagId  field_id  (objectName)
unreceipted  actionview  helpers/tags/base.ts  tagId  field_id  (methodName)
unreceipted  actionview  helpers/tags/check-box.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/check-box.ts  render  add_default_name_and_field_for_value  (checkedValue)
unreceipted  actionview  helpers/tags/check-box.ts  isChecked  to_i  (checkedValue)
unreceipted  actionview  helpers/tags/check-box.ts  hiddenFieldForCheckbox  tag  (merge!)
unreceipted  actionview  helpers/tags/collection-check-boxes.ts  checkbox  checkbox  (objectName)
unreceipted  actionview  helpers/tags/collection-check-boxes.ts  checkbox  checkbox  (methodName)
unreceipted  actionview  helpers/tags/collection-helpers.ts  label  slice  (inputHtmlOptions)
unreceipted  actionview  helpers/tags/collection-helpers.ts  renderCollection  value_for_collection  (valueMethod)
unreceipted  actionview  helpers/tags/collection-helpers.ts  renderCollection  value_for_collection  (textMethod)
unreceipted  actionview  helpers/tags/collection-helpers.ts  renderCollectionFor  stringify_keys  (options)
unreceipted  actionview  helpers/tags/collection-radio-buttons.ts  radioButton  radio_button  (objectName)
unreceipted  actionview  helpers/tags/collection-radio-buttons.ts  radioButton  radio_button  (methodName)
unreceipted  actionview  helpers/tags/collection-select.ts  render  fetch  (options)
unreceipted  actionview  helpers/tags/collection-select.ts  render  select_content_tag  (options)
unreceipted  actionview  helpers/tags/collection-select.ts  render  select_content_tag  (htmlOptions)
unreceipted  actionview  helpers/tags/collection-select.ts  render  options_from_collection_for_select  (collection)
unreceipted  actionview  helpers/tags/collection-select.ts  render  options_from_collection_for_select  (valueMethod)
unreceipted  actionview  helpers/tags/collection-select.ts  render  options_from_collection_for_select  (textMethod)
unreceipted  actionview  helpers/tags/color-field.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/date-select.ts  render  datetime_selector  (options)
unreceipted  actionview  helpers/tags/date-select.ts  render  datetime_selector  (htmlOptions)
unreceipted  actionview  helpers/tags/datetime-field.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/file-field.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/grouped-collection-select.ts  render  fetch  (options)
unreceipted  actionview  helpers/tags/grouped-collection-select.ts  render  select_content_tag  (options)
unreceipted  actionview  helpers/tags/grouped-collection-select.ts  render  select_content_tag  (htmlOptions)
unreceipted  actionview  helpers/tags/grouped-collection-select.ts  render  option_groups_from_collection_for_select  (collection)
unreceipted  actionview  helpers/tags/grouped-collection-select.ts  render  option_groups_from_collection_for_select  (groupMethod)
unreceipted  actionview  helpers/tags/grouped-collection-select.ts  render  option_groups_from_collection_for_select  (groupLabelMethod)
unreceipted  actionview  helpers/tags/grouped-collection-select.ts  render  option_groups_from_collection_for_select  (optionKeyMethod)
unreceipted  actionview  helpers/tags/grouped-collection-select.ts  render  option_groups_from_collection_for_select  (optionValueMethod)
unreceipted  actionview  helpers/tags/label.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/label.ts  render  new  (templateObject)
unreceipted  actionview  helpers/tags/label.ts  render  new  (objectName)
unreceipted  actionview  helpers/tags/label.ts  render  new  (methodName)
unreceipted  actionview  helpers/tags/label.ts  translation  new  (objectName)
unreceipted  actionview  helpers/tags/label.ts  translation  humanize  (methodName)
unreceipted  actionview  helpers/tags/number-field.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/radio-button.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/radio-button.ts  render  add_default_name_and_field_for_value  (tagValue)
unreceipted  actionview  helpers/tags/search-field.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/select.ts  render  fetch  (options)
unreceipted  actionview  helpers/tags/select.ts  render  grouped_options_for_select  (choices)
unreceipted  actionview  helpers/tags/select.ts  render  options_for_select  (choices)
unreceipted  actionview  helpers/tags/select.ts  render  select_content_tag  (options)
unreceipted  actionview  helpers/tags/select.ts  render  select_content_tag  (htmlOptions)
unreceipted  actionview  helpers/tags/text-area.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/text-area.ts  constructor  new  (objectName)
unreceipted  actionview  helpers/tags/text-area.ts  constructor  humanize  (methodName)
unreceipted  actionview  helpers/tags/text-field.ts  render  stringify_keys  (options)
unreceipted  actionview  helpers/tags/text-field.ts  constructor  new  (objectName)
unreceipted  actionview  helpers/tags/text-field.ts  constructor  humanize  (methodName)
unreceipted  actionview  helpers/tags/time-zone-select.ts  render  select_content_tag  (options)
unreceipted  actionview  helpers/tags/time-zone-select.ts  render  select_content_tag  (htmlOptions)
unreceipted  actionview  helpers/tags/weekday-select.ts  render  select_content_tag  (options)
unreceipted  actionview  helpers/tags/weekday-select.ts  render  select_content_tag  (htmlOptions)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- No enrollment change in this story (actionview enrolls in `call-args-naming-actionview-lookup-renderer-template`).
- `pnpm parity:api:calls:args` is green.
