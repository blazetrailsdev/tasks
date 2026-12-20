---
title: "libxml-ruby-parse-recover"
status: draft
updated: 2026-12-20
rfc: "0321-libxml-ruby"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`XML::Parser#parse` raises only when the document is not well formed **and** the context is not in recovery mode: `(xmlParseDocument(ctxt) == -1 || !ctxt->wellFormed) && ! ctxt->recovery` (`vendor/libxml-ruby/6.0.0/ext/libxml/ruby_xml_parser.c:69`). `packages/libxml-ruby/lib/parser.ts` `parse()` goes through libxml2-wasm `XmlDocument.fromString` / `fromBuffer`. Those throw `XmlParseError` on any collected error even with `ParseOption.XML_PARSE_RECOVER` (probed: `fromString("<a><b></a>", { option: 1 })` throws), so `Document.string("<a><b></a>", { options: XML::Parser::Options::RECOVER })` raises where upstream returns the recovered document.

## Acceptance criteria

- [ ] Get the recovered document out of libxml2-wasm under RECOVER: an upstream option, a patched read path over `xmlReadMemory`, or a fork.
- [ ] `Parser#parse` skips the raise when `context.options & RECOVER`, mirroring `ruby_xml_parser.c:69`, with a test.
