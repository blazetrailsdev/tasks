---
title: "libxml-ruby-document-child-and-node-base-uri"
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

`test_parser.rb` `test_file_base_uri` (`vendor/libxml-ruby/6.0.0/test/test_parser.rb:73-83`) and `test_string_options` (`:157-195`) need `XML::Document#child` (`ext/libxml/ruby_xml_document.c:1110`), `XML::Node#base_uri` (`ext/libxml/ruby_xml_node.c`) and `XML::Parser::Options` (`NOCDATA`, `NOENT`). They are parked `BLOCKED: libxml-ruby-document-child-and-node-base-uri` in `packages/libxml-ruby/test/test-parser.test.ts`.

## Acceptance criteria

- [ ] Add `Document#child`, `Node#base_uri` and `Parser::Options` over libxml2-wasm.
- [ ] Un-skip `file base uri` (and `string options` once `libxml-ruby-document-xpath-context-find` lands).
