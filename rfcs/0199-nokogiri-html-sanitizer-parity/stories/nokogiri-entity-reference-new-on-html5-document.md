---
title: "nokogiri: EntityReference.new passes a parse5 id to libxml2 on an HTML5 document"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-gumbo-builds-libxml-tree
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11935
claim: "2026-12-27T13:00:27Z"
assignee: "nokogiri-entity-reference-new-on-html5-document"
blocked-by: null
closed-reason: null
---

## Context

`EntityReference.new(document, name)` calls `xmlNewReference(xml_doc, name)` on the unwrapped document (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_entity_reference.c`, `new`). In Nokogiri an HTML5 document is a libxml2 tree, so the reference can be added to it.

In trails an HTML5 document is a parse5 tree. The constructor in `packages/nokogiri/lib/xml/entity-reference.ts` has no parse5 arm: it passes `document.pointerId`, which for a parse5 document is the counter from `parse5PointerId` (`lib/xml/node/parse5.ts`), to libxml2 as an `xmlDoc *`. libxml2 then reads the document's fields from an unrelated low wasm address. `new EntityReference(HTML5.Document.parse("<p>x"), "amp")` returns a node, and `doc.root.addChild(node)` raises `ArgumentError: Requires a Node, NodeSet or String argument`. `ProcessingInstruction` and `Document#createEntity` got a guard in trails#11689; this constructor did not.

## Acceptance criteria

- [ ] `new EntityReference(html5Doc, name)` never passes a parse5 pointer id to libxml2, and the node it returns can be added to the document as in Nokogiri. If `nokogiri-gumbo-builds-libxml-tree` lands first, the unchanged constructor satisfies this and only the test is needed.
- [ ] A test covers it on an HTML5 document.
