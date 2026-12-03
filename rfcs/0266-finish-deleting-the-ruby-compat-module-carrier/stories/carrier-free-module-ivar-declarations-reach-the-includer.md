---
title: "A carrier-free module's ivar declarations reach its includer"
status: in-progress
updated: 2026-12-03
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: ["ruby-compat", "actionpack"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11015
claim: "2026-12-03T01:07:36Z"
assignee: "carrier-free-module-ivar-declarations-reach-the-includer"
blocked-by: null
closed-reason: null
---

## Context

`attr_reader` / `attr_writer` on a module (`rbModAttrReader({ prototype: mod }, ...)`,
`packages/ruby-compat/lib/object.ts`) declares `@name` behind the `_name` field
in the `ivarFields` table, keyed on the module. `ivarField` walks the
receiver's prototype chain to find a declaration. A carrier-free module
(CLAUDE.md, "A Ruby module is a JS object or a JS class") leaves no link in
the includer's prototype chain, so `rbObjIvarGet` / `rbObjIvarSet` /
`rbObjInstanceVariables` on an includer's instance read the bare `name` field
and miss the value the copied accessor stores in `_name`.

In MRI an includer's instances carry the ivars a module's methods use because
the module's method table is in the ancestry (`include_modules_at`,
`vendor/ruby/v3.3.11/class.c:1253`).

Sites: `rbModAppendFeatures`, `rbModPrependFeatures` and `extendObject` in
`packages/ruby-compat/lib/include.ts`. Affected today:
`ActionController::TestCase::Behavior`'s `attr_reader :response, :request`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/test_case.rb`), whose
tests remove the ivar with `remove_instance_variable "@#{variable}"`
(`vendor/rails/v8.0.5.2/actionpack/test/controller/test_case_test.rb:892`).

## Acceptance criteria

- `include`, `prepend` and `extend` of a plain-object or class module copy the
  module's ivar declarations to the includer's prototype (the extended object
  for `extend`); a declaration of the includer's own stands.
- A declaration is copied only together with the member the same call copies:
  an ancestor of a plain module contributes only its enumerable accessors'
  ivars, and `extend` of a class that is not a class module does not carry its
  prototype's declarations.
- `packages/ruby-compat/test/include.test.ts` pins each arm, and each test
  fails without its copy.
- actionpack's `<variable> missing for <method> raises error` tests call
  `rbObjRemoveInstanceVariable(tc, "@response")` as Rails does.
