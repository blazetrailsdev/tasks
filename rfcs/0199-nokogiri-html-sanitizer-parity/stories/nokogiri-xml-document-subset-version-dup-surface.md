---
title: "nokogiri-xml-document-subset-version-dup-surface"
status: claimed
updated: 2026-12-08
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-08T18:44:52Z"
assignee: "nokogiri-gumbo-tree-construction-error-coverage"
blocked-by: null
closed-reason: null
---

## Context

`nokogiri-port-test-document-rb-1-remainder-2` ported the remaining `vendor/nokogiri/v1.19.7/test/xml/test_document.rb` tests into `packages/nokogiri/test/xml/test-document.test.ts`; these are `it.skip` under `// BLOCKED: nokogiri-xml-document-subset-version-dup-surface`, written against a `PendingDocument` interface in that file, because trails lacks the surface:

- `XML::Node.new(name, doc)` / `Element.new` / `Text.new` / `EntityReference.new(doc, name)` (`lib/nokogiri/xml/node.rb`, `entity_reference.rb`): the TS constructors take a libxml2-wasm node (`packages/nokogiri/lib/xml/node.ts:64`). Tests: `subclass initialize modify` (`:142-152`), `manually adding reference entities` (`:61-70`).
- `Document#create_internal_subset`, `#create_external_subset`, `#external_subset`, `ParseOptions#dtdload` loading a DTD (`ext/nokogiri/xml_node.c`, `xml_dtd.c`). Tests at `:267-326`.
- `Document#version` (`:328-330`).
- `Document#dup(level)` / `#clone(level)` (`lib/nokogiri/xml/document.rb`, `ext/nokogiri/xml_document.c` `duplicate_document`), and `Node#parse` (`xml/node.rb`). Tests at `:466-492`.
- `PP.pp(document, out)` writes nothing today (`:261-265`).
- `Document`'s `undef_method :swap, :default_namespace=, :line, :add_namespace, :line=` (`lib/nokogiri/xml/document.rb:434-437`).

## Acceptance criteria

- [ ] Each surface above is ported at its nokogiri name, and every `BLOCKED: nokogiri-xml-document-subset-version-dup-surface` test runs unskipped with the `PendingDocument` cast removed.
