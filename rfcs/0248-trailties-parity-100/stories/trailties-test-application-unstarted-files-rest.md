---
title: "trailties-test-application-unstarted-files-rest"
status: in-progress
updated: 2026-12-13
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11389
claim: "2026-12-13T02:10:15Z"
assignee: "test-unit-scaffold-templates-use-module-namespacing"
blocked-by: null
closed-reason: null
---

## Context

Left from `trailties-test-application-unstarted-files`, which ported
`vendor/rails/v8.0.5.2/railties/test/application/system_test_case_test.rb` (3 tests,
`packages/trailties/test/application/system-test-case.test.ts`; `Capybara.app_host` is
`vite.appHost`, exported from `@blazetrails/actionpack/system-testing`) and wrote
`active_storage/validating_service_test.rb:23` into
`packages/trailties/test/application/active-storage/validating-service.test.ts`.
That one is parked `// BLOCKED: engine-models-seated-without-invented-initializers`:
`packages/actionmailbox/lib/engine.ts`'s invented `action_mailbox.app` initializer imports
`inbound-email.js`, which loads `ActiveStorage::Blob` at boot and trips the test's
`on_load(:active_storage_blob)` raise (verified 2026-12-08).

Not started, all under `vendor/rails/v8.0.5.2/railties/test/application/`:

- `active_job_adapter_test.rb` (3): runs `bin/trails test` through the harness's `trails()`
  (see `packages/trailties/test/application/test-runner.test.ts`).
- `per_request_digest_cache_test.rb` (2): `:54` asserts a template digest value and
  `ActionView::LookupContext::DetailsKey.digest_caches`; `:62` asserts `DetailsKey.clear` is
  called twice per request.
- `active_storage/uploads_integration_test.rb` (1).
- `bin_setup_test.rb:39` "bin setup output" (needs PostgreSQL; `:12` is in
  `trailties-isolation-app-pnpm-install-breaks-prepare`).

## Acceptance criteria

- [ ] Each listed test is matched in `pnpm parity:test -- --package trailties`, or parked
      `PERMANENT-SKIP:` naming a CLAUDE.md section.
- [ ] `validating-service.test.ts`'s test is un-skipped once
      `engine-models-seated-without-invented-initializers` lands.

## Where the rest went (trails#11389)

`active_storage/uploads_integration_test.rb`, `bin_setup_test.rb` "bin setup output" and the
`validating-service.test.ts` un-skip are owned by `trailties-test-application-uploads-and-bin-setup`.
