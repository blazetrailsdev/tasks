---
title: "nokogiri-html4-sax-parser-context-and-xml-push-parser"
status: in-progress
updated: 2026-12-24
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-html4-document-and-fragment"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11806
claim: "2026-12-24T16:16:15Z"
assignee: "nokogiri-html4-document-title-accessors"
blocked-by: null
closed-reason: null
---

## Context

Split from `nokogiri-html4-document-and-fragment` for the LOC ceiling. That story ported
`HTML4::SAX::Parser` (`packages/nokogiri/lib/html4/sax/parser.ts`) and `HTML4::SAX::PushParser`
(`packages/nokogiri/lib/html4/sax/push-parser.ts`). Two pieces are left:

- `Nokogiri::HTML4::SAX::ParserContext` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html4/sax/parser_context.rb`,
  `ext/nokogiri/html4_sax_parser_context.c:6-94`: `native_memory`, `native_file`, `parse_with`).
  Until it exists, `HTML4::SAX::Parser#parse` / `#parse_memory` / `#parse_file` resolve
  `related_class("ParserContext")` (`xml/sax/parser.rb`) to `XML::SAX::ParserContext` and parse the
  input as XML. It needs `htmlCreateMemoryParserCtxt` and `htmlCreateFileParserCtxt` wrapped in
  `packages/nokogiri/lib/extension.ts`; both are already exported by `libxml2-wasm`. A working body
  is on the local branch `nokogiri-html4-document-and-fragment-wip`.
- `HTML4::SAX::PushParser`'s C superclass is `XML::SAX::PushParser`
  (`ext/nokogiri/html4_sax_push_parser.c:92-93`), which is not ported
  (`lib/nokogiri/xml/sax/push_parser.rb`, `ext/nokogiri/xml_sax_push_parser.c`). It supplies
  `options`, `options=`, `replace_entities` and `replace_entities=`.
  `packages/nokogiri/parity.config.ts` still lists `/xml/sax/push_parser.rb` as `NOT_CALLED`; a
  ported subclass now needs it, so that row goes with the port.

## Acceptance criteria

- `packages/nokogiri/lib/html4/sax/parser-context.ts` ports the three C functions, and
  `HTML4.SAX.Parser#parse("<p>x")` reports HTML's implied `html` and `body` elements.
- The `Nokogiri::XML::SAX::Parser` example of `packages/nokogiri/test/test-class-resolver.test.ts`
  (`vendor/nokogiri/v1.19.7/test/test_class_resolver.rb`) is un-skipped.
- `XML::SAX::PushParser` is ported at `packages/nokogiri/lib/xml/sax/push-parser.ts` and
  `HTML4::SAX::PushParser` extends it.
- `test_default_options` (`vendor/nokogiri/v1.19.7/test/html4/sax/test_push_parser.rb`) is ported.
