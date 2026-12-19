---
title: "trailties-namespaced-generators-module-namespacing"
status: draft
updated: 2026-12-19
rfc: "0248-trailties-parity-100"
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

`packages/trailties/test/generators/namespaced-generators.test.ts` keeps 15 `it.skip` (lines 70-459) with no owner;
`port-namespaced-generators-tests-onto-test-case` is done, and with the skips removed they still fail on trails
(2026-12-19). Rails: `vendor/rails/v8.1.4.1/railties/test/generators/namespaced_generators_test.rb`.

- Controller, helper and model templates do not wrap the class in the application namespace
  (`module TestApp` in `rails/controller/templates/controller.rb.tt`, `rails/helper/templates/helper.rb.tt`,
  `active_record/model/templates/model.rb.tt` via `module_namespacing`): the generated
  `app/controllers/test_app/account-controller.ts` has no `namespace TestApp`.
- Model module files (`module.rb.tt`) are emitted as `export const Admin = { ... }` and not nested in
  `namespace TestApp { namespace Admin ...`.
- The five `NamespacedMailerGeneratorTest` tests fail with `Cannot read properties of null (reading 'start')`.

## Acceptance criteria

- [ ] The 15 tests run un-skipped and pass in `namespaced-generators.test.ts`.
