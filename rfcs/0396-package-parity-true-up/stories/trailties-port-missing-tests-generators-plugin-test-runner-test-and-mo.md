---
title: "trailties: port 29 missing tests across 7 files"
status: blocked
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: trailties-tests
packages:
  - "trailties"
deps:
  - trailties-test-plugin-test-runner-and-engine
  - stdin-is-tty-reads-descriptor-zero
deps-rfc: []
est-loc: 406
priority: null
pr: trails#11599
claim: "2026-12-19T21:40:59Z"
assignee: "trailties-parity-ratchet-gate"
blocked-by: "remaining engine tests need a bootable generated engine: generated-module-wrap-is-not-erasable-syntax, trailties-test-engine-commands-and-test; plugin runner part shipped in trails#11599"
closed-reason: null
---

## Context

`pnpm parity:test --package trailties --missing --cached` on trails `3d2c9df2a7` reports these 29 Ruby tests with no TS counterpart.

- `generators/plugin_test_runner_test.rb → generators/plugin-test-runner.test.ts`
  - run default
  - run multiple files
  - mix files and line filters
  - multiple line filters
  - output inline by default
  - only inline failure output
  - fail fast
  - raise error when specified file does not exist
  - executed only once
  - warnings option
- `railties/generators_test.rb → trailties/generators.test.ts`
  - controllers are correctly namespaced when engine is mountable
  - models are correctly namespaced when engine is mountable
  - table name prefix is correctly namespaced when engine is mountable
  - helpers are correctly namespaced when engine is mountable
  - controllers are not namespaced when engine is not mountable
  - models are not namespaced when engine is not mountable
  - helpers are not namespaced when engine is not mountable
- `application/active_storage/uploads_integration_test.rb → application/active-storage/uploads-integration.test.ts`
  - creating new upload
- `application/bin_setup_test.rb → application/bin-setup.test.ts`
  - bin setup
  - bin setup output
- `engine/commands_test.rb → engine/commands.test.ts`
  - help command work inside engine
  - runner command work inside engine
  - console command work inside engine
  - dbconsole command work inside engine
  - server command work inside engine
  - server command broadcast logs
- `engine/test_test.rb → engine/test.test.ts`
  - automatically synchronize test schema
- `generators/test_runner_in_engine_test.rb → generators/test-runner-in-engine.test.ts`
  - run default
  - rerun snippet is relative path

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package trailties --missing` no longer lists any of them.
