---
title: "pagy-console-test-asserts-strict-module-lt"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

`vendor/pagy/43.8.9/test/unit/pagy/modules/console_test.rb:26` asserts
`_(MockContext).must_be :<, Pagy::Method`, the strict `Module#<`.

`packages/pagy/test/pagy/modules/console.test.ts:34` ports it as
`expect(rbClassInheritedP(MockContext, Pagy.Method)).toBeTruthy()`. `rbClassInheritedP`
is `rb_class_inherited_p`, `Module#<=` (`packages/ruby-compat/lib/include.ts:670-680`),
and answers `true` when both arguments are the same module. The receipt at
`packages/pagy/parity/assertion-receipts.ts:20-28` says "`Module#<` is
`rbClassInheritedP`", which is wrong, and the receipt is not needed:
`assertOperator(klass, "<", mod)` from `@blazetrails/activesupport/testing/assertions`
dispatches to the real `Module#<`, as
`packages/actionpack/test/action-controller/controller/route-helpers.test.ts:19` and
`packages/flipper/test/test/adapters/active-record.test.ts` do.

## Acceptance criteria

- `console.test.ts` asserts the strict `<`, and the assertion fails for a module compared
  with itself.
- The `console_test.rb` row is deleted from `packages/pagy/parity/assertion-receipts.ts`.
- `pnpm parity:test --package pagy --assertions` reports no new mismatch.
