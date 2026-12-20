---
title: "Port uploads_integration_test and bin setup output"
status: in-progress
updated: 2026-12-20
rfc: "0248-trailties-parity-100"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11608
claim: "2026-12-20T02:10:15Z"
assignee: "trailties-test-application-uploads-and-bin-setup"
blocked-by: null
closed-reason: null
---

## Context

Left from `trailties-test-application-unstarted-files-rest`, which ported
`active_job_adapter_test.rb` (3) and `per_request_digest_cache_test.rb` (1 ported; `:62` is
parked `PERMANENT-SKIP:`, because its two `DetailsKey.clear` calls come from the
`on_load(:action_view)` hooks at
`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch.rb:160` and
`vendor/rails/v8.1.4.1/actionmailer/lib/action_mailer.rb:110`, run by autoload during the first
request; checked against Rails 8.1.4.1, a second request makes no call). The rest did not fit the
PR's LOC ceiling.

Not started, under `vendor/rails/v8.1.4.1/railties/test/application/`:

- `active_storage/uploads_integration_test.rb` `test_creating_new_upload`: runs
  `active_storage:install`, `generate model user name:string avatar:attachment` and `db:migrate`
  through the harness's `trails()`, then posts a `Rack::Test::UploadedFile`
  (`packages/rack-test/lib/uploaded-file.ts`). It needs `railties/test/fixtures/files/racecar.jpg`;
  trailties has no `test/fixtures/files` yet. Sibling harness file:
  `packages/trailties/test/application/active-storage/engine-integration.test.ts`.
- `bin_setup_test.rb:39` `test_bin_setup_output`: needs a PostgreSQL server for
  `db:system:change --to=postgresql`. `:12` is in
  `trailties-isolation-app-pnpm-install-breaks-prepare`.
- `active_storage/validating_service_test.rb:23` is written in
  `packages/trailties/test/application/active-storage/validating-service.test.ts` and parked
  `// BLOCKED: engine-models-seated-without-invented-initializers`.

## Acceptance criteria

- [ ] `test_creating_new_upload` and `test_bin_setup_output` are matched in
      `pnpm parity:test --package trailties`, or parked `PERMANENT-SKIP:` naming a CLAUDE.md
      section.
- [ ] `validating-service.test.ts`'s test is un-skipped once
      `engine-models-seated-without-invented-initializers` lands.
