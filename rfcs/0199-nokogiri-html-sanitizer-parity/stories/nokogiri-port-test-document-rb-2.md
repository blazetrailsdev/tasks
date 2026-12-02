---
title: "nokogiri-port-test-document-rb-2"
status: in-progress
updated: 2026-12-02
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-document-create-node-blocks"]
deps-rfc: []
est-loc: 600
priority: 4
pr: trails#10996
claim: "2026-12-02T00:56:41Z"
assignee: "html-sanitizer-foreign-content-style-scrubbing"
blocked-by: null
closed-reason: null
---

## Context

Second half of `vendor/nokogiri/v1.19.7/test/xml/test_document.rb` (131 missing of 136 on `parity:test --package nokogiri`). The four `*_with_block` tests are owned by `nokogiri-document-create-node-blocks`. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The missing tests in `test_document.rb:671-end` are ported with nokogiri's names; libxml2-export-blocked tests are skipped with a reason.
