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

The same function also sets `@node` when `xerror->node` is non-null, to `rxml_node_wrap` of `xmlCopyNode(xerror->node, 2)`
(`ext/libxml/ruby_xml_error.c:84-96`): a copy that belongs to no document. `rxmlErrorWrap` (`lib/error.ts:195`) never
fills it, so `Error#node` is always `null`, though trails#12104 typed it `Node | null`. That PR also renames
`packages/libxml-ruby` to `packages/libxml`.

## Acceptance criteria

- [ ] Read domain, code, str1-3 and int1-2 off the xmlError (raw `XmlErrorStruct` accessors, or an upstream libxml2-wasm change).
- [ ] Fill them in `Parser#parse` / `SaxParser#parse` and un-skip `error` and `bad xml` with the full Ruby assertions.
- [ ] Fill `Error#node` in `rxmlErrorWrap` with a `Node` over `xmlCopyNode(xerror.node, 2)` when the xmlError has a node,
      and leave it `null` otherwise, with a test of both arms.
