---
title: "nokogiri: SAX Document/Parser names; SyntaxErrors extend Nokogiri::SyntaxError"
status: in-progress
updated: 2026-12-06
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11190
claim: "2026-12-06T15:24:18Z"
assignee: "nokogiri-html5-node-prepended-onto-xml-node"
blocked-by: null
closed-reason: null
---

## Context

The other inheritance misses in `pnpm parity:api --package nokogiri` that don't wait on HTML4:

- `Nokogiri::XML::SAX::Document` and `SAX::Parser` are `SaxDocument` / `SaxParser` (`packages/nokogiri/lib/xml/sax/document.ts`, `parser.ts`), so both read `ts-class-missing`.
- `Nokogiri::CSS::SyntaxError < ::Nokogiri::SyntaxError` (`vendor/nokogiri/v1.19.7/lib/nokogiri/css/syntax_error.rb`), but the TS class extends `Error` (`packages/nokogiri/lib/css/syntax-error.ts:2`).
- `Nokogiri::XML::SyntaxError < ::Nokogiri::SyntaxError` (`lib/nokogiri/xml/syntax_error.rb`), but the TS class extends `StandardError` (`packages/nokogiri/lib/xml/syntax-error.ts:4`).

`HTML5::Document < HTML4::Document` is left to `nokogiri-html4-document`.

## Acceptance criteria

- [ ] `SaxDocument` / `SaxParser` are renamed `Document` / `Parser` in their files, with importers updated.
- [ ] `Nokogiri::SyntaxError` (`lib/nokogiri/syntax_error.rb`) is the superclass of both `CSS::SyntaxError` and `XML::SyntaxError`.
- [ ] Those four rows leave the inheritance mismatches in `pnpm parity:api --package nokogiri`.
