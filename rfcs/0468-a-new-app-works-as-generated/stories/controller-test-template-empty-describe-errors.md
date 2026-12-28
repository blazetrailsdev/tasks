---
title: "controller-test-template-empty-describe-errors"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:16:44Z"
assignee: "controller-test-template-empty-describe-errors"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/generators/test-unit/controller/templates/functional_test.ts.tt:25-28` keeps Rails' commented `the truth` arm (`vendor/rails/v8.0.5.2/railties/lib/rails/generators/test_unit/controller/templates/functional_test.rb.tt`) inside a `describe`. With no actions (or `--skip-routes`) the generated file has a `describe` with no tests, which vitest reports as "No test found in suite", so `bin/trails test` errors where Rails' empty class runs 0 tests. The mailer template (trails#11172) and the model template emit `it.todo("the truth")` for that arm.

## Acceptance criteria

- [ ] `trails generate controller Foo` (no actions) followed by `bin/trails test` reports no error for `test/controllers/foo-controller.test.ts`.
- [ ] The controller template's empty arm matches the mailer and model templates.
