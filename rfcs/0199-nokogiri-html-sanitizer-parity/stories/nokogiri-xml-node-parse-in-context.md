---
title: "nokogiri-xml-node-parse-in-context"
status: claimed
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
  - nokogiri-xml-document-fragment-native-new
  - nokogiri-libxml2-wasm-export-free-and-hash-scan
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2026-12-22T10:50:38Z"
assignee: "nokogiri-libxml2-wasm-export-free-and-hash-scan"
blocked-by: null
closed-reason: null
---

## Context

`DocumentFragment`'s constructor (`packages/nokogiri/lib/xml/document-fragment.ts`) ports `Nokogiri::XML::DocumentFragment#initialize` (`vendor/nokogiri/v1.18.3/lib/nokogiri/xml/document_fragment.rb:85-110`). Its context arm is `context.parse(tags, options)`, i.e. `Node#parse` (`xml/node.rb:1105-1160`) → `in_context` (`xmlParseInNodeContext`). trails ports neither `Node#parse` nor `in_context`, and libxml2-wasm exports no `xmlParseInNodeContext`, so the arm takes the no-context `<root>` wrapper parse and carries `@missingRailsCall parse — CONVERGEABLE nokogiri-xml-node-parse-in-context`.

## Acceptance criteria

- [ ] `XML::Node#parse` is ported (with `in_context`, via a libxml2-wasm build exporting `xmlParseInNodeContext` or equivalent).
- [ ] `DocumentFragment`'s context arm is `context.parse(tags, options)` and the receipt is deleted.
