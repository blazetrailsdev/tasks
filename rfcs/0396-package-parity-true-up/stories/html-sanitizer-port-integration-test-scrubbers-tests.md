---
title: "html-sanitizer: port 6 missing tests from integration/test_scrubbers.rb"
status: blocked
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: html-sanitizer-tests
packages:
  - "html-sanitizer"
deps:
  - loofah-html4-document-and-fragment
deps-rfc: []
est-loc: 84
priority: null
pr: null
claim: "2026-12-20T00:40:30Z"
assignee: "html-sanitizer-port-integration-test-scrubbers-tests"
blocked-by: "loofah-html4-document-and-fragment: all 6 missing tests exercise Loofah::HTML4::Document/DocumentFragment (loofah/v2.25.3/test/integration/test_scrubbers.rb:84-161, :164 LOOFAH_HTML_DOCUMENT_CLASSES), which trails does not port yet; HTML5 variants already exist"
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
