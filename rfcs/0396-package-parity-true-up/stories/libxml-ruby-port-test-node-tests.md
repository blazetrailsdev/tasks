---
title: "libxml-ruby: port 24 missing tests from test_node.rb"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: libxml-ruby-tests
packages:
  - "libxml-ruby"
deps: []
deps-rfc: []
est-loc: 336
priority: null
pr: trails#11631
claim: "2026-12-20T17:50:52Z"
assignee: "libxml-ruby-api-missing-attr-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package libxml-ruby --missing --cached` on trails `3d2c9df2a7` reports these 24 Ruby tests with no TS counterpart.

- `test_node.rb → test-node.test.ts`
  - doc class
  - doc node type
  - root class
  - root node type
  - node class
  - context
  - find
  - node child get
  - node doc
  - name
  - node find
  - equality
  - equality 2
  - equality nil
  - equality wrong type
  - content
  - base
  - output escaping
  - output escaping sanity
  - space preserve
  - empty
  - save no empty tags
  - set content
  - document node marks document

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package libxml-ruby --missing` no longer lists any of them.
