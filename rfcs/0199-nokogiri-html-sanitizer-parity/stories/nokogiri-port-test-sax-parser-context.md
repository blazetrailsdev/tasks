---
title: "nokogiri-port-test-sax-parser-context"
status: in-progress
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-xml-sax-parser-and-context
deps-rfc: []
est-loc: null
priority: null
pr: trails#11851
claim: "2026-12-25T11:44:32Z"
assignee: "nokogiri-port-test-html4-meta-encoding"
blocked-by: null
closed-reason: null
---

## Context

`vendor/nokogiri/v1.19.7/test/xml/sax/test_parser_context.rb:23-250` has no port: `packages/nokogiri/parity.config.ts` lists it as `NOT_YET_PORTED`. `XML::SAX::ParserContext` itself is ported by trails#11743 (`packages/nokogiri/lib/xml/sax/parser-context.ts`), where the port of this file did not fit the PR's LOC ceiling. `packages/nokogiri/test/xml/sax/parser-context.trails.test.ts` covers the same behaviour in the meantime.

A complete, passing port (about 190 lines) is on the local branch `nokogiri-port-test-sax-parser-context-wip`.

## Acceptance criteria

- [ ] Every test of `test_parser_context.rb` is ported to `packages/nokogiri/test/xml/sax/test-parser-context.test.ts` under nokogiri's names, and its `unportedFiles` row in `packages/nokogiri/parity.config.ts` is deleted.
- [ ] The tests of `parser-context.trails.test.ts` that the port duplicates are deleted.
