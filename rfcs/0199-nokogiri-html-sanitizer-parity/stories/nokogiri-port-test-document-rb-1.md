---
title: "nokogiri-port-test-document-rb-1"
status: done
updated: 2026-11-30
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 600
priority: 3
pr: trails#10936
claim: "2026-11-30T11:43:40Z"
assignee: "nokogiri-port-test-document-rb-1"
blocked-by: null
closed-reason: null
---

## Context

`parity:test --package nokogiri` is 113/366. `vendor/nokogiri/v1.19.7/test/xml/test_document.rb` → `packages/nokogiri/test/xml/test-document.test.ts` has 131 missing of 136. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The missing tests in `test_document.rb:1-670` are ported with nokogiri's names; tests that need an unported libxml2 export are skipped with a reason naming `nokogiri-libxml2-wasm-export-missing-c-functions`.
