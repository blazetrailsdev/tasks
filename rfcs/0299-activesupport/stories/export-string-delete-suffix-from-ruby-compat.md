---
title: "Export String#delete_suffix from ruby-compat and retire the open-coded copies"
status: draft
updated: 2026-12-07
rfc: "0299-activesupport"
cluster: null
packages: ["activesupport", "actionview"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`String#delete_suffix` (`vendor/ruby/v3.3.11/string.c:10878` `rb_str_delete_suffix`) has no
exported ruby-compat function, so each Rails body that calls it open-codes it:

- `packages/ruby-compat/lib/string/method-table.ts:393-397` has a module-private
  `deleteSuffix` (and `deletePrefix` beside it), reachable only through the `RString`
  method table.
- `packages/activesupport/lib/core-ext/load-error.ts:14-16` re-declares a local
  `deleteSuffix` for `LoadError#is_missing?`
  (`activesupport/lib/active_support/core_ext/load_error.rb`).
- `packages/actionview/lib/helpers/form-helper.ts` `FormBuilder#fieldsFor` spells
  `object_name.to_s.delete_suffix("[]")`
  (`actionview/lib/action_view/helpers/form_helper.rb:2312`) as an `endsWith` /
  `slice(0, -2)` pair (trails#8327 review finding 1).

That is three call sites, which satisfies ruby-compat's "only what trails actually calls"
rule.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- ruby-compat exports `deleteSuffix` (`packages/ruby-compat/lib/string/method-table.ts:648`), and zeitwerk already imports it.

## Acceptance criteria

- [ ] `packages/activesupport/lib/core-ext/load-error.ts:14` drops its local `deleteSuffix` and imports ruby-compat's.
- [ ] `FormBuilder#fieldsFor` calls `deleteSuffix(String(objectName), "[]")` in place of the `endsWith` / `slice(0, -2)` pairs at `packages/actionview/lib/helpers/form-helper.ts:679` and `:806`.
- [ ] `pnpm parity:api:extra:gate` stays green for ruby-compat.
