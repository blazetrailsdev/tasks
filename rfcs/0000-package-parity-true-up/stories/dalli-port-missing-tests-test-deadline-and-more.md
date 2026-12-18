---
title: "dalli: port 13 missing tests across 3 files"
status: ready
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: dalli-tests
packages:
  - "dalli"
deps: []
deps-rfc: []
est-loc: 182
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package dalli --missing --cached` on trails `3d2c9df2a7` reports these 13 Ruby tests with no TS counterpart.

- `test_deadline.rb → test-deadline.test.ts`
  - counts down the time left
  - clamps to the time left when that is shorter
  - raises once the deadline has passed
  - takes minimum and error
  - rejects anything but a finite number of seconds
  - yields the client, returns the block's value and clears the deadline afterwards
  - sets no deadline for Float::INFINITY, keeping an outer one
  - clears the deadline when the block raises
  - keeps the earlier deadline when nested
  - leaves an outer deadline alone when given an invalid one
  - applies only to the calling thread or fiber and to other clients not at all
- `test_digest_class.rb → test-digest-class.test.ts`
  - raises error with invalid digest_class
- `test_gem_compatibility.rb → test-gem-compatibility.test.ts`
  - can perform basic operations after gem is required

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
