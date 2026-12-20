---
title: "libxml-ruby-attr-ns-and-namespaces"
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

`LibXML::XML::Attr#ns?` and `#namespaces` (`vendor/libxml-ruby/6.0.0/lib/libxml/attr.rb:56-71`) read `Attr#ns` (`ext/libxml/ruby_xml_attr.c` `rxml_attr_ns_get`, wraps `XML::Namespace`) and build `XML::Namespaces`. `namespace.rb` and `namespaces.rb` are listed `unportedFiles` in `packages/libxml-ruby/parity.config.ts`, so `packages/libxml-ruby/lib/attr.ts` lacks both members.

## Acceptance criteria

- [ ] Port `XML::Namespace` / `XML::Namespaces` (drop their `unportedFiles` rows) and `Attr#ns`.
- [ ] Add `Attr#isNs` and `Attr#namespaces` mirroring attr.rb, with tests.
