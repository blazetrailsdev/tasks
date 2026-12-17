---
title: "mapper-ports-deprecated-positional-options-hash"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11533
claim: "2026-12-17T11:51:09Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1's `Mapper` keeps a deprecated positional options Hash beside the new
keyword arguments, warns through `ActionDispatch.deprecator` and copies the
Hash into the keywords with `assign_deprecated_option` /
`assign_deprecated_options`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb:667-684`).
The arms, in two shapes:

- **A separate positional slot** (`deprecated_options = nil`, `is_a?(Hash)`):
  `mount` (`mapper.rb:605-616`) and both `namespace`s (`:1097-1103`, `:1775`).
- **A trailing Hash in a splat** (`grep(Hash).any? && extract_options!`):
  `get`, `post`, `patch`, `put`, `delete`, `options`, `connect`
  (`:739`, `:763`, `:787`, `:811`, `:835`, `:859`, `:885`), `scope`
  (`:989-990`), `resource` (`:1490-1491`), `resources` (`:1663-1664`) and
  `match` (`:1837-1838`).

trails#11489 ported the keyword shape only
(`packages/actionpack/lib/action-dispatch/routing/mapper.ts`):
`MapperTest > deprecated hash` is `BLOCKED:` on this story, and five tests run
without their `assert_deprecated` (rows in
`packages/actionpack/parity/assertion-receipts.ts` naming this story).

## Converged shape

- **Separate slot** (`mount`, `namespace`): keep both slots, per CLAUDE.md,
  "Ruby idioms that do not translate literally" (optional positional before
  trailing options): `namespace(name, deprecatedOptions = null, { as, path,
shallowPath, shallowPrefix, ...options } = {}, block)`,
  `mount(app = null, deprecatedOptions = null, { as, via, at, ... } = {})`. A
  Hash in the positional slot runs `assignDeprecatedOption(s)` as Rails does;
  repo callers move to the keyword slot.
- **Splat** (verb helpers, `match`, `scope`, `resource(s)`): a trailing JS
  object is both Ruby's trailing Hash and its keywords, so no call can reach
  the arm. That shape needs an operator ruling first (a distinct keyword
  carrier, or ruling the arm permanent); record it before porting.

## Acceptance criteria

- [ ] `assignDeprecatedOption(s)` ported at their Rails names and called from `mount` and `namespace` as Rails calls them.
- [ ] Operator ruling recorded for the splat arms, and those arms ported or cited to it.
- [ ] `MapperTest > deprecated hash` un-skipped; the five `assert_deprecated` receipts deleted and the assertions ported.
- [ ] Repo callers moved to the keyword slot (no deprecation warnings in the suite).
