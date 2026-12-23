---
title: "trailties: un-skip 22 non-permanent skipped tests"
status: done
updated: 2026-12-23
rfc: "0396-package-parity-true-up"
cluster: trailties-tests
packages:
  - "trailties"
deps:
  - engine-models-seated-without-invented-initializers
deps-rfc: []
est-loc: 330
priority: null
pr: trails#11710
claim: "2026-12-23T02:04:43Z"
assignee: "trailties-unskip-non-permanent-skips"
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package trailties` on `3d2c9df2a7`).

- `generators/namespaced_generators_test.rb → packages/trailties/test/generators/namespaced-generators.test.ts:`
  - L70: namespaced controller skeleton is created
  - L94: namespaced controller with additional namespace
  - L103: helper is also namespaced
  - L155: adds namespace to model
  - L164: model with namespace
  - L228: invokes default test framework
  - L240: mailer skeleton is created
  - L249: mailer with i18n helper
  - L257: invokes default test framework
  - L267: invokes default template engine
  - L280: invokes default template engine even with no action
  - L287: scaffold on invoke
  - L346: scaffold with namespace on invoke
  - L400: scaffold with nested namespace on invoke
  - L459: api scaffold with namespace on invoke
- `application/initializers/i18n_test.rb → packages/trailties/test/application/initializers/i18n.test.ts:`
  - L70: locale files should be added to the load path
  - L88: load_path handles Pathname argument correctly
  - L106: load_path is populated before eager loaded models
  - L139: locales are reloaded if they change between requests
  - L168: new locale files are loaded
  - L198: I18n.load_path is reloaded
- `application/active_storage/validating_service_test.rb → packages/trailties/test/application/active-storage/validating-service.test.ts:`
  - L25: boot application with model using active storage should not load active storage blob

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package trailties` shows no non-permanent skips in these files.
