---
title: "html-sanitizer: port 6 missing tests from integration/test_scrubbers.rb"
status: done
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: html-sanitizer-tests
packages:
  - "html-sanitizer"
deps:
  - loofah-html4-document-and-fragment
deps-rfc: []
est-loc: 84
priority: null
pr: trails#11885
claim: "2026-12-26T19:38:35Z"
assignee: "html-sanitizer-port-integration-test-scrubbers-tests"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package loofah --missing --cached` on trails `3d2c9df2a7` reports these 6 Ruby tests with no TS counterpart.

- `integration/test_scrubbers.rb → integration/test-scrubbers.test.ts`
  - is a shortcut for parse-and-scrub
  - is a shortcut for parse-and-scrub
  - is a shortcut for parse-and-scrub
  - is a shortcut for parse-and-scrub
  - only scrub subtree
  - only scrub subtrees

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package loofah --missing` no longer lists any of them.
