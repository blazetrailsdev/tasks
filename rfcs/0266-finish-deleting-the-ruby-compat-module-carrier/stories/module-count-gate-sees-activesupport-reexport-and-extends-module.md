---
title: "module-count-gate-sees-activesupport-reexport-and-extends-module"
status: in-progress
updated: 2026-12-02
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11024
claim: "2026-12-02T19:25:53Z"
assignee: "date-and-date-time-types-reach-the-multiparameter-module-with-rb-call-super"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:modules` (`scripts/parity/module-count.ts`) counts `new Module`, `superMethod(` and `import` / `export … from` statements naming `Module` from `@blazetrails/ruby-compat` or one of its subpaths (`IMPORT_RE`, `scripts/parity/module-count.ts:36-37`). `@blazetrails/activesupport` re-exports `Module`, so a file that imports it from there is not counted, and neither is `class X extends Module`.

Found on trails#11008: `AcceptsMultiparameterTime` (`packages/activemodel/lib/type/helpers/accepts-multiparameter-time.ts`) and `InstanceMethodsOnActivation` (`packages/activemodel/lib/secure-password.ts`) both imported `Module` from `@blazetrails/activesupport` and extended it. Dropping the carrier from both moved no mark: activemodel's `moduleImport` was already 0 in `scripts/parity/module-count-mark.json`. The same blind spot still hides `LazilyDefineAttributes extends Module` (`packages/activemodel/lib/validations/acceptance.ts:38`) and `packages/activemodel/lib/attribute-methods.ts:19`, which imports `Module` from activesupport.

RFC 0266's README counts seven `class X extends Module` sites by hand because the gate cannot.

## Acceptance criteria

- [ ] `IMPORT_RE` also matches a `Module` specifier imported or re-exported from `@blazetrails/activesupport` (and its subpaths), so those files count under `moduleImport`.
- [ ] `class X extends Module` is counted, as its own kind or under an existing one, so the seven Rails `class X < Module` ports are visible to the ratchet.
- [ ] `scripts/parity/module-count-mark.json` is seeded once with the newly visible counts in the same PR that widens the counter, and is only-shrink from then on; the PR body lists every site the wider counter found.
- [ ] `scripts/parity/module-count.test.ts` (or the gate's existing test) covers an activesupport import and an `extends Module`.
