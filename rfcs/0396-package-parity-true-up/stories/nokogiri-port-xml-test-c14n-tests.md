---
title: "nokogiri: port 4 missing tests from xml/test_c14n.rb"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: nokogiri-tests
packages:
  - "nokogiri"
deps: []
deps-rfc: []
est-loc: 56
priority: null
pr: trails#11624
claim: "2026-12-20T14:31:46Z"
assignee: "connection-pool-fork-tracker-defined-under-guard"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package nokogiri --missing --cached` on trails `3d2c9df2a7` reports these 4 Ruby tests with no TS counterpart.

- `xml/test_c14n.rb → xml/test-c14n.test.ts`
  - 3 1
  - raise on canonicalization failure
  - wrong params
  - inclusive namespaces converted with to str

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package nokogiri --missing` no longer lists any of them.
