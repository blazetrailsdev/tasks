---
title: "libxml-ruby-xml-encoding"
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

Upstream `encoding:` (`vendor/libxml-ruby/6.0.0/lib/libxml/parser.rb:30-38`, `ext/libxml/ruby_xml_parser_context.c` `rxml_parser_context_encoding_set`) and `Document#to_s(encoding:)` (`ext/libxml/ruby_xml_document.c:869-894`) take an `XML::Encoding` integer (`ext/libxml/ruby_xml_encoding.c`) and raise `ArgumentError` for an unknown one; `to_s` dumps `"UTF-8"` by default. `packages/libxml-ruby/lib/parser/context.ts` takes an encoding name string, and `lib/document.ts` `toString` reads only `indent`. `test_parser.rb:60` passes `LibXML::XML::Encoding::ISO_8859_1`; `packages/libxml-ruby/test/test-parser.test.ts` "file encoding" passes `"ISO-8859-1"`.

## Acceptance criteria

- [ ] Port `XML::Encoding` (constants, `to_s`, `from_s`) from ruby_xml_encoding.c.
- [ ] `Context#encoding=` and `Document#toString({ encoding })` take the integer and raise `ArgumentError` on an unknown value; "file encoding" uses the constants.
