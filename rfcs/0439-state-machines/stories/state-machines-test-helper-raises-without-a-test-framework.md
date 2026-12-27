---
title: "The state-machines test helper raises its message without a test framework"
status: draft
updated: 2026-12-27
rfc: "0439-state-machines"
cluster: null
packages: ["state-machines"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:arms:throws` counts 7 rows for `packages/state-machines/lib/test-helper.ts`, its whole mark (`packages/state-machines/parity/arm-throw-mark.json`). They are the framework dispatch helpers of `vendor/state-machines/v0.306.0/lib/state_machines/test_helper.rb`, `_sm_assert` to `_sm_flunk` (the last two assertions are at `:705` and `:715`). Each asks `defined?(::Minitest)`, then `defined?(::RSpec)`, and otherwise raises: `raise message unless condition`.

The ports (`_smAssert` at `packages/state-machines/lib/test-helper.ts:634`, `_smRefute`, `_smAssertEqual`, `_smAssertNil`, `_smFlunk`, `_smAssertEmpty`, `_smRefuteEmpty`) have one arm, which calls Vitest's `expect` or `assert.fail`. The module imports `vitest`, so it cannot be used where Vitest is not running, as the gem's can be used with no framework loaded.

`state-machines-test-helper-empty-assertions-are-uncalled` deletes two of the seven.

## Acceptance criteria

- [ ] Each helper that remains asks whether Vitest is running, asserts through it if so, and otherwise raises `RuntimeError` with the message, as the gem's last arm does.
- [ ] Importing the test helper does not need `vitest` to be installed.
- [ ] A test covers the arm without a framework, and `packages/state-machines/parity/arm-throw-mark.json` falls to zero.
