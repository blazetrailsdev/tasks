---
title: "trailties-namespaced-generators-module-namespacing"
status: done
updated: 2026-12-20
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11616
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/test/generators/namespaced-generators.test.ts` keeps 15 `it.skip` (lines 70-459) with no owner;
`port-namespaced-generators-tests-onto-test-case` is done, and with the skips removed they still fail on trails
(2026-12-19). Rails: `vendor/rails/v8.1.4.1/railties/test/generators/namespaced_generators_test.rb`.

- A generated Ruby `module TestApp … end` is the file's directory, never an `export namespace` block
  (`packages/trailties/CLAUDE.md` § "A generated Ruby module is its directory", ruled by the operator on
  2026-12-18, trails#11598). `module_namespacing` / `wrap_with_namespace` (`rails/generators/base.rb:294-310`)
  emit the class unwrapped, so the skipped assertions on `/namespace TestApp/` and
  `/namespace TestApp \{\n {2}class …/` are converged to the directory shape (the file sits under `test_app/`,
  the class is a top-level `export class`), as trails#11598 did for `adds namespace to application record`.
  Do not restore a wrapper to make them pass.
- Model module files (`module.rb.tt`) are emitted as `export const Admin = { ... }`; under the ruling a nested
  module is its directory (`app/models/test_app/admin/`), not a `namespace TestApp { namespace Admin` block.
- The five `NamespacedMailerGeneratorTest` tests fail with `Cannot read properties of null (reading 'start')`.

## Acceptance criteria

- [ ] The 15 tests run un-skipped and pass in `namespaced-generators.test.ts`.
