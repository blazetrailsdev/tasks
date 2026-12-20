---
title: "libxml-ruby-document-xpath-context-find"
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

`LibXML::XML::Document#context`, `#find` and `#find_first` (`vendor/libxml-ruby/6.0.0/lib/libxml/document.rb:123-137`) build an `XML::XPath::Context` (`ext/libxml/ruby_xml_xpath_context.c`), which trails does not port. `packages/libxml-ruby/lib/document.ts` therefore lacks them, and `test_parser.rb` `test_string_options` (`vendor/libxml-ruby/6.0.0/test/test_parser.rb:157-195`) is parked as `BLOCKED: libxml-ruby-document-child-and-node-base-uri` in `packages/libxml-ruby/test/test-parser.test.ts`; it also needs `XML::Parser::Options` and `XML::Document#child`.

## Acceptance criteria

- [ ] Port `XML::XPath::Context` (enough for `register_namespaces_from_node`, `register_namespaces`, `find`) over libxml2-wasm's XPath.
- [ ] Add `Document#context`, `#find`, `#find_first` mirroring document.rb.
- [ ] `pnpm parity:api --package libxml-ruby --missing` no longer lists them for document.rb.
