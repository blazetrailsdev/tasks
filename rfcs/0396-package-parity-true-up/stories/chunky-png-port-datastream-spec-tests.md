---
title: "chunky-png: port 2 missing tests from datastream_spec.rb"
status: ready
updated: 2026-12-18
rfc: "0396-package-parity-true-up"
cluster: chunky-png-tests
packages:
  - "chunky-png"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package chunky-png --missing --cached` on trails `3d2c9df2a7` reports these 2 Ruby tests with no TS counterpart.

- `datastream_spec.rb → datastream.test.ts`
  - should raise ChunkyPNG::UnitsUnknown if we request dpi but the units are unknown
  - should write iTXt chunks correctly

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package chunky-png --missing` no longer lists any of them.
