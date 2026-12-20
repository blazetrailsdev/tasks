---
title: "libxml-ruby-parse-raises-only-when-not-well-formed"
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

`vendor/libxml-ruby/6.0.0/ext/libxml/ruby_xml_parser.c:69` raises only when `xmlParseDocument` returns -1 or `!ctxt->wellFormed`. A namespace error (`<a:b/>`, level ERROR) leaves the document well-formed: Ruby passes it to `Error.get_handler` and returns the document. libxml2-wasm's `XmlDocument.fromString`/`fromBuffer` throw `XmlParseError` for any diagnostic at level >= ERROR, so trails' `Parser#parse` (`packages/libxml-ruby/lib/parser.ts`) raises.

## Acceptance criteria

- [ ] `Parser.string("<a:b/>").parse` passes the namespace error to the handler and returns a Document, as `rxml_parser_parse` does.
- [ ] A test covering it.
