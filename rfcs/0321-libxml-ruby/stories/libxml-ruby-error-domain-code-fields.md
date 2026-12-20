---
title: "libxml-ruby-error-domain-code-fields"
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

`test_parser.rb` `test_error` and `test_bad_xml` (`vendor/libxml-ruby/6.0.0/test/test_parser.rb:223-268`) assert `XML::Error#domain`, `#code`, `#str1`-`#str3`, `#int1`-`#int2`, which C fills from `xmlError` (`ext/libxml/ruby_xml_error.c` `rxml_error_wrap`). libxml2-wasm 0.7.2's `ErrorDetail` (`lib/libxml2.d.mts`) exposes only message, file, level, line and col, so `packages/libxml-ruby/lib/parser.ts` cannot fill them. Both tests are parked `BLOCKED: libxml-ruby-error-domain-code-fields` in `packages/libxml-ruby/test/test-parser.test.ts`.

## Acceptance criteria

- [ ] Read domain, code, str1-3 and int1-2 off the xmlError (raw `XmlErrorStruct` accessors, or an upstream libxml2-wasm change).
- [ ] Fill them in `Parser#parse` / `SaxParser#parse` and un-skip `error` and `bad xml` with the full Ruby assertions.
