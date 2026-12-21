---
title: "nokogiri-libxml2-wasm-sax-handler"
status: blocked
updated: 2026-12-03
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: ["nokogiri-libxml2-wasm-export-free-and-hash-scan"]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: "libxml2-wasm 0.7.2 (pinned, latest on npm 2026-12-03) still exports none of the C functions this story needs; waits on the upstream-release / vendored-build route tracked by nokogiri-libxml2-wasm-export-missing-c-functions"
closed-reason: null
---

## Context

`Nokogiri::XML::SAX::Parser#parse_memory`/`#parse_io` and `SAX::ParserContext.memory`/`.io`/`.file` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/sax/parser.rb`, `parser_context.rb`, `ext/nokogiri/xml_sax_parser.c`, `xml_sax_parser_context.c`) drive libxml2's `xmlSAXHandler` callbacks. libxml2-wasm 0.7.1's raw binding (`libxml2raw.d.mts`) exposes no `xmlSAXHandler`, `xmlCreateMemoryParserCtxt`, `xmlCreatePushParserCtxt` or `xmlParseChunk`, so trails' `SaxParser` (`packages/nokogiri/lib/xml/sax/parser.ts`) walks a parsed DOM instead.

## Acceptance criteria

- [ ] The libxml2-wasm build used by `Nokogiri.LibXml2` exposes a SAX handler and memory/IO parser contexts, so `nokogiri-xml-sax-parser-and-context` can port `SAX::Parser` / `SAX::ParserContext` over real SAX events.
