---
title: "nokogiri-html4-document"
status: blocked
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  ["nokogiri-libxml2-wasm-export-free-and-hash-scan", "html5-document-extends-xml-document-chain"]
deps-rfc: []
est-loc: 200
priority: 4
pr: null
claim: "2026-12-04T03:46:26Z"
assignee: "nokogiri-html4-document"
blocked-by: "needs html5-document-extends-xml-document-chain (HTML5::Document < HTML4::Document < XML::Document) and nokogiri-libxml2-wasm-export-missing-c-functions (libxml2-wasm 0.7.2 exports no html* parser for test_document_encoding)"
closed-reason: null
---

## Context

Ruby's `Nokogiri::HTML5::Document < Nokogiri::HTML4::Document`
(`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/document.rb`), and
`HTML4::Document#meta_encoding` / `#meta_content_type`
(`vendor/nokogiri/v1.19.7/lib/nokogiri/html4/document.rb:12-18`, `:60-64`) are inherited by every
HTML5 document. trails has no `HTML4::Document`, so trails#10888 placed `metaEncoding` and
`metaContentType` on `packages/nokogiri/lib/html5/document.ts` with
`@noRailsEquivalent CONVERGEABLE nokogiri-html4-document`. Campfire's
`Opengraph::Document#sanitize_content` reads it.

## Acceptance criteria

- `HTML4::Document` exists at `packages/nokogiri/lib/html4/document.ts` with `meta_encoding`,
  `meta_encoding=` and `meta_content_type` ported from `html4/document.rb`.
- `HTML5::Document` extends it, and the two members leave `html5/document.ts` with their
  `CONVERGEABLE nokogiri-html4-document` receipts.
- Nokogiri's `test/html4/test_document_encoding.rb` meta-encoding tests are ported.
