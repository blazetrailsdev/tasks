---
title: "nokogiri-xml-node-wrap-attr-fragment-arms"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 8
pr: trails#11107
claim: "2026-12-04T18:17:09Z"
assignee: "nokogiri-xml-node-wrap-attr-fragment-arms"
blocked-by: null
closed-reason: null
---

## Context

Left over from trails#10964, which ported every `noko_xml_node_wrap` switch arm (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:2414-2454`). Still unported from the arms' classes: `DTD#keys`/`#each`/`#html5_dtd?` (`lib/nokogiri/xml/dtd.rb`; needs `external_id`/`system_id` from `xml_dtd.c`), `EntityDecl.new` (`entity_decl.rb`), `ProcessingInstruction#initialize` (`processing_instruction.rb`, `xml_processing_instruction.c`).

## Acceptance criteria

- [ ] The listed DTD members are ported in `packages/nokogiri/lib/xml/`. `EntityDecl.new` and `ProcessingInstruction#initialize` need `xmlAddDocEntity` / `xmlNewDocPI`, which libxml2-wasm 0.7.2 does not export; they moved to `nokogiri-processing-instruction-and-entity-decl-new`.
