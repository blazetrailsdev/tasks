---
title: "call-args-naming-actionview-helpers-leftovers"
status: in-progress
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps:
  - output-buffer-capture-async-block-converge
deps-rfc: []
est-loc: null
priority: null
pr: trails#11344
claim: "2026-12-11T01:02:54Z"
assignee: "call-args-naming-actionview-helpers-leftovers"
blocked-by: null
closed-reason: null
---

## Context

Left over from `call-args-naming-actionview-helpers` / `-tags`. With actionview in
`enrollment.callArgsNaming`, `pnpm parity:api:calls:args` still reports:

```text
unreceipted  actionview  helpers/tag-helper.ts  contentTag  content_tag_string  (capture)
unreceipted  actionview  helpers/tags/check-box.ts  hiddenFieldForCheckbox  tag  (merge!)
```

- `content_tag` (`vendor/rails/v8.0.5.2/actionview/lib/action_view/helpers/tag_helper.rb:533`)
  passes `capture(&block)` inline; `packages/actionview/lib/helpers/tag-helper.ts` `contentTag`
  binds it to a local to branch on an async capture (the `output-buffer-capture-async-block-converge` arm).
- `hidden_field_for_checkbox` (`.../helpers/tags/check_box.rb:60`) passes
  `options.slice(...).merge!(...)`; the port's `Object.assign(slice(...), {...})` is not credited
  because the `merge!` idiom needs a named receiver, and the only accepted spelling is `mergeBang`.
  A PERMANENT `@missingRailsName` is rejected as `receipt-on-convergeable` (no naming class covers either).

## Acceptance criteria

- Both rows are gone from `pnpm parity:api:calls:args` with actionview enrolled, by converging
  the call (or by a naming-taxonomy class in `packages/parity/lib/api-compare/naming-taxonomy.ts`
  that genuinely covers it), not by baselining.
