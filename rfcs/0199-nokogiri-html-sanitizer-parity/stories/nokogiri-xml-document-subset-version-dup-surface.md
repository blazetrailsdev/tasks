---
title: "nokogiri-xml-document-subset-version-dup-surface"
status: blocked
updated: 2026-12-08
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  [
    "nokogiri-libxml2-wasm-export-missing-c-functions",
    "nokogiri-xml-parse-dtdload-resolves-external-dtd",
    "nokogiri-xml-node-parse-in-context",
    "nokogiri-libxml2-wasm-export-free-and-hash-scan",
    "protocol-nokogiri-dup-inspect-pretty-print",
  ]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2026-12-08T18:44:52Z"
assignee: "nokogiri-gumbo-tree-construction-error-coverage"
blocked-by: "constructors, version and external_subset reader shipped in trails#11269; create_internal_subset / create_external_subset / dup / clone wait on libxml2-wasm exporting xmlCreateIntSubset, xmlNewDtd and xmlCopyDoc (nokogiri-libxml2-wasm-export-missing-c-functions), Node#parse on nokogiri-xml-node-parse-in-context, dtdload on nokogiri-xml-parse-dtdload-resolves-external-dtd, PP.pp on protocol-nokogiri-dup-inspect-pretty-print"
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

## Shipped and remaining

Shipped by the trails PR for `nokogiri-gumbo-tree-construction-error-coverage`: `XML::Node.new(name, doc)`, `Text.new`, `EntityReference.new(doc, name)` (`Element.new` inherits `Node`'s), `Document#version` and `Node#external_subset`. `subclass initialize modify` and `version` run unskipped. `PP.pp(document, out)` is left to `protocol-nokogiri-dup-inspect-pretty-print` (RFC 0277), which ports `PP::Node`; its `inspect` also needs a class path for the C-defined `Nokogiri::XML::Element` and `Comment`, which `constant-residue.json` lists as `excluded`. `manually adding reference entities` builds its tree and is parked under `nokogiri-xml-document-to-html-writes-nothing`.

Still open, and why:

- `create_internal_subset` (`xmlCreateIntSubset`, `ext/nokogiri/xml_node.c:852-876`) and `create_external_subset` (`xmlNewDtd`, `:885-909`): libxml2-wasm 0.7.2 exports neither. `nokogiri-libxml2-wasm-nsdef-write-and-create-int-subset` already covers the first.
- `Document#dup(level)` / `#clone(level)` shipped in trails#11684 with their tests, over the now-exported `xmlCopyDoc`. Only `node ownership after document dup` / `clone` stay skipped, for `Node#parse`.
- The `Node.new` yield arm's `dup` still waits on `Node#dup` (`nokogiri-xml-node-dup-over-xml-doc-copy-node`).
- `Node#parse` (`xmlParseInNodeContext`): `nokogiri-xml-node-parse-in-context`.
- `ParseOptions#dtdload` loading `staff.dtd`: `external_subset` answers `nil` after `Document.parse(STAFF, XML_FILE) { |c| c.dtdload }` because no input provider resolves the DTD's path. libxml2-wasm exports `xmlRegisterInputProvider`; this one needs no upstream release.
- `undef_method :swap, :default_namespace=, :line, :add_namespace, :line=`: `XML::Node` has none of those five members in trails yet, and `rbModUndefMethod` raises `NameError` for an undefined name, so each is undefined once `Node` ports it. The `line` / `line=` tests already pass.
