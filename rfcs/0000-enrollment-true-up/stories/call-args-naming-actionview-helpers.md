---
title: "actionview helpers (outside tags/) spell Rails' argument identifiers"
status: ready
updated: 2026-12-06
rfc: "0000-enrollment-true-up"
cluster: call-args-naming
packages:
  - "actionview"
  - "parity"
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found by the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`): with every package in `enrollment.callArgsNaming` (`parity.config.ts`, read by `packages/parity/lib/api-compare/lint-call-args.ts:111`), `pnpm parity:api:calls:args` reports these naming rows (`unreceipted <pkg> <file> <tsMethod> <rubyCall> (<identifier>)`), measured at trails `9265476771`:

```text
unreceipted  actionview  helpers/atom-feed-helper.ts  entry  new  (xml)
unreceipted  actionview  helpers/capture-helper.ts  provide  append!  (content)
unreceipted  actionview  helpers/date-helper.ts  selectMonth  build_select  (join)
unreceipted  actionview  helpers/date-helper.ts  timeAgoInWords  distance_of_time_in_words  (now)
unreceipted  actionview  helpers/form-helper.ts  button  field_name  (value)
unreceipted  actionview  helpers/form-helper.ts  button  field_id  (value)
unreceipted  actionview  helpers/form-options-helper.ts  optionsForSelect  option_value_selected?  (selected)
unreceipted  actionview  helpers/form-options-helper.ts  optionsFromCollectionForSelect  extract_values_from_collection  (selected)
unreceipted  actionview  helpers/number-helper.ts  numberToPhone  number_to_phone  (number)
unreceipted  actionview  helpers/number-helper.ts  numberToPhone  number_to_phone  (options)
unreceipted  actionview  helpers/output-safety-helper.ts  safeJoin  join  (sep)
unreceipted  actionview  helpers/tag-helper.ts  attributes  tag_options  (toH)
unreceipted  actionview  helpers/tag-helper.ts  tagString  content_tag_string  (content)
unreceipted  actionview  helpers/tag-helper.ts  tag  tag_options  (escape)
unreceipted  actionview  helpers/tag-helper.ts  contentTag  content_tag_string  (capture)
unreceipted  actionview  helpers/tag-helper.ts  contentTag  content_tag_string  (escape)
unreceipted  actionview  helpers/tag-helper.ts  contentTag  content_tag_string  (escape)
unreceipted  actionview  helpers/tag-helper.ts  tokenList  safe_join  (tokens)
unreceipted  actionview  helpers/text-helper.ts  simpleFormat  split_paragraphs  (text)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- No enrollment change in this story.
- `pnpm parity:api:calls:args` is green.
