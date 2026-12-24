---
title: "nokogiri-port-test-html4-sax-parser"
status: done
updated: 2026-12-24
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-html4-sax-parser-context-and-xml-push-parser"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11823
claim: "2026-12-24T21:44:29Z"
assignee: "nokogiri-port-test-html4-document-fragment-rest"
blocked-by: null
closed-reason: null
---

## Context

trails#11806 ported `HTML4::SAX::ParserContext` (`packages/nokogiri/lib/html4/sax/parser-context.ts`), so
`HTML4::SAX::Parser` now parses its input as HTML. Its upstream tests are not ported:

- `vendor/nokogiri/v1.19.7/test/html4/sax/test_parser.rb` (290 lines)
- `vendor/nokogiri/v1.19.7/test/html4/sax/test_parser_context.rb` (154 lines)

Both are `NOT_YET_PORTED` in `packages/nokogiri/parity.config.ts:46-47`. Only two TS-only cases in
`packages/nokogiri/test/html4/document.trails.test.ts` ("HTML4::SAX::Parser") cover the class.
`nokogiri-port-test-sax-parser-context` is the XML counterpart.

## Acceptance criteria

- Both files are ported under their names, in `packages/nokogiri/test/html4/sax/`, and any port bug they show is fixed.
- Their two rows are deleted from `packages/nokogiri/parity.config.ts`, and `pnpm parity:changed` passes.
- The "HTML4::SAX::Parser" cases of `document.trails.test.ts` are removed once the ported tests cover them.
