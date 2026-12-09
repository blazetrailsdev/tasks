---
title: "Port remaining unstarted railties application test files"
status: in-progress
updated: 2026-12-09
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11284
claim: "2026-12-09T01:20:51Z"
assignee: "test-unit-scaffold-generator-renders-through-template"
blocked-by: null
closed-reason: null
---

## Context

Left from `trailties-test-application-singletons-rest` (path_generation_test.rb landed in trails#10932). Not started:
`vendor/rails/v8.0.5.2/railties/test/application/system_test_case_test.rb` (3), `active_job_adapter_test.rb` (3), `per_request_digest_cache_test.rb` (2), `active_storage/validating_service_test.rb` (1), `active_storage/uploads_integration_test.rb` (1), `bin_setup_test.rb:39` "bin setup output" (needs PostgreSQL; `bin_setup_test.rb:12` is in `trailties-isolation-app-pnpm-install-breaks-prepare`). `active_job_adapter` runs `bin/trails test` through the harness's `trails()` (see `packages/trailties/test/application/test-runner.test.ts`).

## Acceptance criteria

- [ ] Each listed test is matched in `pnpm parity:test -- --package trailties`, or parked `PERMANENT-SKIP:` naming a CLAUDE.md section.
