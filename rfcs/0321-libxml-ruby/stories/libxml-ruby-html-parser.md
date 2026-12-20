---
title: "libxml-ruby-html-parser"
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

`test_sax_parser.rb` `test_nil_io` (`vendor/libxml-ruby/6.0.0/test/test_sax_parser.rb:177-183`) calls `LibXML::XML::HTMLParser.io(nil)`; `html_parser.rb` is an `unportedFiles` row in `packages/libxml-ruby/parity.config.ts`. The test is parked `BLOCKED: libxml-ruby-html-parser` in `packages/libxml-ruby/test/test-sax-parser.test.ts`.

## Acceptance criteria

- [ ] Port `XML::HTMLParser` (`lib/libxml/html_parser.rb`, at least `.io`) and drop its `unportedFiles` row.
- [ ] Un-skip `nil io` in test-sax-parser.test.ts.
