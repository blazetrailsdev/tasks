---
title: "mapper-ports-deprecated-positional-options-hash"
status: draft
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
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

Rails 8.1's `Mapper` keeps a deprecated positional options Hash beside the new
keyword arguments, warns through `ActionDispatch.deprecator` and copies the
Hash into the keywords:

- `assign_deprecated_option` / `assign_deprecated_options`
  (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb:667-684`)
- `match`'s `deprecated_options` arm (`mapper.rb:605-616`)
- `namespace`'s and `mount`'s `deprecated_options` (`mapper.rb:1097-1103`, and `mount`)
- `scope`'s `deprecated_options` / `resources` / `resource` arms

trails#11489 ported the keyword shape only: `packages/actionpack/lib/action-dispatch/routing/mapper.ts`
takes the options in the positional slot, so the deprecated arm is unreachable.
`MapperTest > deprecated hash` is skipped (`BLOCKED:`) and five tests run without
their `assert_deprecated` (rows in `packages/actionpack/parity/assertion-receipts.ts`).

## Converged shape

Per CLAUDE.md, "Ruby idioms that do not translate literally" (optional positional
before trailing options): keep both slots. `namespace(name, deprecatedOptions = null, { as, path, ... } = {}, block)`,
`mount(app = null, deprecatedOptions = null, { at, as, via, ... } = {})`, likewise
`match` / `scope`. A non-null positional Hash calls `assignDeprecatedOptions`,
which warns via `ActionDispatch.deprecator` and copies each key into the
keyword locals, as Rails does. Callers written with options in the second slot
then warn, as in Rails 8.1; sweep repo callers to the keyword slot.

## Acceptance criteria

- [ ] `assignDeprecatedOption(s)` ported at their Rails names and called where Rails calls them.
- [ ] `MapperTest > deprecated hash` un-skipped; the five `assert_deprecated` receipts deleted and the assertions ported.
- [ ] Repo callers moved to the keyword slot (no deprecation warnings in the suite).
