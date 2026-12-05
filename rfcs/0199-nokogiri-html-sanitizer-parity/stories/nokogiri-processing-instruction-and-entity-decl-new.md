---
title: "nokogiri-processing-instruction-and-entity-decl-new"
status: blocked
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: "libxml2-wasm 0.7.2 exports neither xmlNewDocPI nor xmlAddDocEntity; waits on nokogiri-libxml2-wasm-export-missing-c-functions"
closed-reason: null
---

## Context

Left over from the DTD arm of `nokogiri-xml-node-wrap-attr-fragment-arms`, which ported `DTD#system_id` / `#external_id` / `#html5_dtd?` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/dtd.rb`, `ext/nokogiri/xml_dtd.c:164-190`). Two constructors remain, and neither has a libxml2 call libxml2-wasm 0.7.2 exports:

- `ProcessingInstruction.new(document, name, content)` (`ext/nokogiri/xml_processing_instruction.c:12-41`, `lib/nokogiri/xml/processing_instruction.rb`) calls `xmlNewDocPI`.
- `EntityDecl.new(name, doc, *args)` (`lib/nokogiri/xml/entity_decl.rb`) is `doc.create_entity`, which calls `xmlAddDocEntity` (`ext/nokogiri/xml_document.c`, `create_entity`); `Document#create_entity` is unported.

Neither symbol is in `libxml2-wasm/lib/libxml2raw.mjs`'s exports (checked against 0.7.2).

## Acceptance criteria

- [ ] `ProcessingInstruction.new` and `EntityDecl.new` / `Document#createEntity` are ported in `packages/nokogiri/lib/xml/` once libxml2-wasm exports `xmlNewDocPI` and `xmlAddDocEntity` (see `nokogiri-libxml2-wasm-export-missing-c-functions`).
