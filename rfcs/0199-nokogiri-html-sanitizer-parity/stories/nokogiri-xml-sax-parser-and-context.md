---
title: "nokogiri-xml-sax-parser-and-context"
status: in-progress
updated: 2026-12-23
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-libxml2-wasm-sax-handler"]
deps-rfc: []
est-loc: 250
priority: 3
pr: trails#11743
claim: "2026-12-23T03:44:48Z"
assignee: "nokogiri-xml-sax-parser-and-context"
blocked-by: null
closed-reason: null
---

## Context

`parity:api --package nokogiri`: `xml/sax/parser.rb` is 2/8 (`document`, `document=`, `encoding`, `encoding=`, `parse_io`, `parse_memory`), `xml/sax/parser_context.rb` 0/5 (`new`, `io`, `memory`, `file`, `resolve_encoding`), `xml/sax/document.rb` 7/9 (`reference`, `warning`). `parse_io`/`ParserContext.io` may need `_xmlReadIO`; if so, leave that arm on `nokogiri-libxml2-wasm-xinclude-flags-and-read-io`. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `SAX::Parser`, `SAX::ParserContext` and the two `SAX::Document` callbacks are ported at their nokogiri paths.
