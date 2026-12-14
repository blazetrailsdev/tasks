---
title: "A missing controller builds its TestRequest with NilClass"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["actionpack"]
deps:
  - core-classes-have-no-class-object-visitor-keys-by-name
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trails PR 8401.

Ruby's `nil.class` is `NilClass`, a real class. Rails relies on that where a
value's class is taken without a nil check:
`ActionController::TestCase::Behavior#setup_controller_request_and_response`
(`vendor/rails/v8.0.2/actionpack/lib/action_controller/test_case.rb:582`) is
`@request = TestRequest.create(@controller.class)`, so a test whose controller
could not be constructed builds its request with `NilClass`, and
`TestRequest#controller_class` (`:54`) answers `NilClass`.

trails has no class object for `nil.class`. ruby-compat's `NilClass`
(`packages/ruby-compat/src/nil-class.ts`) is a frozen null-prototype method
table (`toI`, `toF`, `toS`, `toA`, `toH`, `inspect`, `matchOperator`,
`isNil`), read by `numeric.ts`, `string/method-table.ts` and activesupport's
`delegation.ts` (`Object.hasOwn(NilClass, method)`). `rbObjClass(null)` answers
the string `"NilClass"`, and activesupport carries two more `class NilClass`
declarations for the core-ext reopenings (`core-ext/object/blank.ts`,
`core-ext/object/json.ts`).

So PR 8401 passes `null` for a missing controller, and
`request.controllerClass()` answers `null` where Rails answers `NilClass`. The
PR's reviewer holds that finding open; it shipped by maintainer decision.

A class with static methods does not work as is: a class function owns `name`,
`length` and `prototype`, so `Object.hasOwn(NilClass, "name")` would make
`delegate :name, allow_nil: true` dispatch to it.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `rbObjClass(null)` answers `rbCNilClass` (`packages/ruby-compat/lib/object.ts:397`), a class that `rbModToS` names `NilClass`.
- The method table that `delegation.ts` probes is separate and can stay as it is.
- `test-case.trails.test.ts:267` still asserts `request.controllerClass()` is `null`.

## Acceptance criteria

- [ ] `setupControllerRequestAndResponse` passes the controller's class as `test_case.rb:582` does, so a missing controller gives `rbCNilClass`.
- [ ] The test in `test-case.trails.test.ts` asserts `request.controllerClass()` answers it.
