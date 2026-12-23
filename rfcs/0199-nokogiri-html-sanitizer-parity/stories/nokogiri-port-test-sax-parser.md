---
title: "nokogiri-port-test-sax-parser"
status: claimed
updated: 2026-12-23
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-xml-sax-parser-and-context"]
deps-rfc: []
est-loc: 600
priority: 4
pr: null
claim: "2026-12-23T13:25:40Z"
assignee: "nokogiri-html4-document"
blocked-by: null
closed-reason: null
---

## Context

`vendor/nokogiri/v1.19.7/test/xml/sax/test_parser.rb` → `packages/nokogiri/test/xml/sax/test-parser.test.ts` is 0/59 on `parity:test --package nokogiri`. Needs the API from `nokogiri-xml-sax-parser-and-context`. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The 59 tests are ported with nokogiri's names; `parse_io` tests blocked on `_xmlReadIO` are skipped with a reason.
