---
title: "nokogiri-port-test-xml-sax-push-parser"
status: in-progress
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-html4-sax-parser-context-and-xml-push-parser"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11837
claim: "2026-12-25T02:44:41Z"
assignee: "nokogiri-port-test-html4-document-rest"
blocked-by: null
closed-reason: null
---

## Context

`XML::SAX::PushParser` was ported at `packages/nokogiri/lib/xml/sax/push-parser.ts` with 7 of the 21 tests of
`vendor/nokogiri/v1.19.7/test/xml/sax/test_push_parser.rb`, in
`packages/nokogiri/test/xml/sax/test-push-parser.test.ts`. The others were left out for the LOC ceiling, among them
`test_finish_should_rethrow_last_error` (`:71`), `test_should_throw_error_returned_by_document` (`:77`),
`test_recover` (`:197`), `test_broken_encoding` (`:214`) and `test_untouched_entities` (`:253`).

## Acceptance criteria

- The remaining tests of `test_push_parser.rb` are ported under their names, and any port bug they show is fixed.
