---
title: "dalli: move 6 tests into the describe block Ruby uses"
status: in-progress
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11606
claim: "2026-12-20T01:40:15Z"
assignee: "dalli-api-missing-cache-result-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on `3d2c9df2a7` counts these tests as present but under a describe path that does not match the Ruby class/context, so they do not score.

- `test_compressor.rb → test-compressor.test.ts`
  - 6 test(s) under the wrong describe

## Acceptance criteria

- [ ] Run `pnpm parity:test --package dalli --missing` to see each test's expected describe path, and move or rename the describe to match.
- [ ] The Desc column is 0 for these files.
