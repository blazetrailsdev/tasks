---
title: "nokogiri-xml-sax-parser-and-context"
status: blocked
updated: 2026-12-01
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps:
  - nokogiri-libxml2-wasm-sax-handler
deps-rfc: []
est-loc: 250
priority: 3
pr: null
claim: "2026-12-01T15:16:44Z"
assignee: "nokogiri-xml-node-wrap-remaining-arms"
blocked-by: "needs nokogiri-libxml2-wasm-sax-handler: libxml2-wasm 0.7.1 exposes no xmlSAXHandler/parser contexts"
closed-reason: null
---

## Context

`parity:api --package nokogiri`: `xml/sax/parser.rb` is 2/8 (`document`, `document=`, `encoding`, `encoding=`, `parse_io`, `parse_memory`), `xml/sax/parser_context.rb` 0/5 (`new`, `io`, `memory`, `file`, `resolve_encoding`), `xml/sax/document.rb` 7/9 (`reference`, `warning`). `parse_io`/`ParserContext.io` may need `_xmlReadIO`; if so, leave that arm on `nokogiri-libxml2-wasm-xinclude-flags-and-read-io`. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `SAX::Parser`, `SAX::ParserContext` and the two `SAX::Document` callbacks are ported at their nokogiri paths.
