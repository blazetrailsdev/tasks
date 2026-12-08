---
title: "nokogiri-document-allocate-uninitialized-raises"
status: in-progress
updated: 2026-12-08
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11252
claim: "2026-12-08T11:32:59Z"
assignee: "nokogiri-document-allocate-uninitialized-raises"
blocked-by: null
closed-reason: null
---

## Context

`vendor/nokogiri/v1.19.7/test/xml/test_document.rb:678-686` (`encoding set on uninitialized document raises without crashing`) calls `Document.allocate` and expects `doc.encoding = "UTF-8"` to raise `RuntimeError`. In nokogiri the raise comes from the C data-pointer check on the unwrapped `xmlDocPtr` (`ext/nokogiri/xml_document.c`, `encoding=` → `Noko_Node_Get_Struct`), not from Ruby code. In trails, `Object.create(XmlDocument.prototype)` is the `allocate` shape, but the `encoding` setter (`packages/nokogiri/lib/xml/document.ts`) raises nothing on a receiver with no `_node` (checked on trails#11190). The test is currently `it.skip` in `packages/nokogiri/test/xml/test-document.test.ts`, citing CLAUDE.md "Runtime facts Node does not expose". That citation does not name the real blocker.

## Acceptance criteria

- [ ] Reading a libxml node off an `XmlDocument` with no `_node` raises `RuntimeError`, as the C struct check does. The `encoding=` path is covered.
- [ ] The test runs unskipped.
