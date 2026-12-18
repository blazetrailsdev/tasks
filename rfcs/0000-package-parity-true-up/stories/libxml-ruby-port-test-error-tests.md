---
title: "libxml-ruby: port 14 missing tests from test_error.rb"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: libxml-ruby-tests
packages:
  - "libxml-ruby"
deps: []
deps-rfc: []
est-loc: 196
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package libxml-ruby --missing --cached` on trails `3d2c9df2a7` reports these 14 Ruby tests with no TS counterpart.

- `test_error.rb → test-error.test.ts`
  - error codes
  - invalid handler
  - handler
  - reset handler
  - get handler
  - verbose handler
  - no handler
  - parse error
  - xpath error
  - double parse
  - double parse register handler
  - libxml parser empty string
  - error domain to s
  - error code to s

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package libxml-ruby --missing` no longer lists any of them.
