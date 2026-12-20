---
title: "libxml-ruby: port 23 missing tests across 2 files"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: libxml-ruby-tests
packages:
  - "libxml-ruby"
deps: []
deps-rfc: []
est-loc: 322
priority: null
pr: trails#11623
claim: "2026-12-20T15:08:45Z"
assignee: "libxml-ruby-api-missing-error-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package libxml-ruby --missing --cached` on trails `3d2c9df2a7` reports these 23 Ruby tests with no TS counterpart.

- `test_parser.rb → test-parser.test.ts`
  - document
  - nil document
  - file
  - noexistent file
  - nil file
  - file encoding
  - file base uri
  - io
  - io gc
  - string io thread
  - string options
  - string encoding
  - error
  - bad xml
  - errors from background thread
- `test_sax_parser.rb → test-sax-parser.test.ts`
  - file
  - file no callbacks
  - noexistent file
  - nil file
  - io
  - nil io
  - string io
  - parse seg fail

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package libxml-ruby --missing` no longer lists any of them.
