---
title: "activesupport: port 19 missing tests from evented_file_update_checker_test.rb"
status: in-progress
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: activesupport-tests
packages:
  - "activesupport"
deps: []
deps-rfc: []
est-loc: 266
priority: null
pr: trails#11580
claim: "2026-12-19T19:25:58Z"
assignee: "activesupport-api-missing-inflector-inflections-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package activesupport --missing --cached` on trails `3d2c9df2a7` reports these 19 Ruby tests with no TS counterpart.

- `evented_file_update_checker_test.rb → evented-file-update-checker.test.ts`
  - should not execute the block if no paths are given
  - should not execute the block if no files change
  - should execute the block once when files are created
  - should execute the block once when files are modified
  - should execute the block once when files are deleted
  - updated should become true when watched files are created
  - updated should become true when watched files are modified
  - updated should become true when watched files are deleted
  - should be robust to handle files with wrong modified time
  - should return max_time for files with mtime = Time.at(0)
  - should cache updated result until execute
  - should execute the block if files change in a watched directory one extension
  - should execute the block if files change in a watched directory any extensions
  - should execute the block if files change in a watched directory several extensions
  - should not execute the block if the file extension is not watched
  - does not assume files exist on instantiation
  - detects files in new subdirectories
  - looked up extensions are inherited in subdirectories not listening to them
  - initialize raises an ArgumentError if no block given

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package activesupport --missing` no longer lists any of them.
