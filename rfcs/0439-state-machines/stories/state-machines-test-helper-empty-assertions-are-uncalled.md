---
title: "state-machines-test-helper-empty-assertions-are-uncalled"
status: draft
updated: 2026-12-26
rfc: "0439-state-machines"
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

`pnpm parity:api:dead` reports `_smAssertEmpty` and `_smRefuteEmpty` (`packages/state-machines/lib/test-helper.ts:679` and `:684`), exported and named by nothing. They port `_sm_assert_empty` and `_sm_refute_empty` (`vendor/state-machines/v0.306.0/lib/state_machines/test_helper.rb:705` and `:715`), which the gem's `lib` defines and never calls either.

## Acceptance criteria

- Both functions are deleted, with the omission receipted if `parity:api` counts them missing.
- `packages/state-machines/parity/dead-port-mark.json` is deleted.
