---
title: "nokogiri: reparenting across documents copies the node, so Node#document follows it"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11723
claim: "2026-12-22T20:11:42Z"
assignee: "nokogiri-reparent-copies-across-documents"
blocked-by: null
closed-reason: null
---

## Context

In Nokogiri, `XML::Node#document` is computed from the C node on every call: `DOC_RUBY_OBJECT(node->doc)` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:791-797`, `rb_xml_node_document`). `reparent_node_with` (`xml_node.c:306-349`) never moves a node between documents: when `reparentee->doc != pivot->doc` it pins the original and reparents an `xmlDocCopyNode` copy made in the pivot's document.

trails differs in both places (`packages/nokogiri/lib/xml/node.ts`):

- `document` is a plain field written once, by the constructor or `nokoXmlNodeWrap`.
- `addChildNode`, `addNextSiblingNode` and `addPreviousSiblingNode` unlink the node and add it to the new tree with no copy arm, for libxml2 and parse5 trees alike.

After `other.root.addChild(doc.atCss("p"))`, the moved wrapper therefore still answers `doc` from `document`. Its later wraps, `decorate` calls and namespace checks go through the old document. The review of trails#11684 found this through `Text.new`, which now reads `XmlTreeCommonStruct.doc(rbDocument.pointerId)` instead of trusting the field.

## Acceptance criteria

- [ ] The three reparenting methods take the cross-document arm of `reparent_node_with` (`xml_node.c:306-349`): pin the original, then add an `xmlDocCopyNode` copy made in the pivot's document. libxml2-wasm exports `xmlDocCopyNode`.
- [ ] As in C, the Ruby-side wrapper ends up on the reparented node, so its `document` is the pivot's document.
- [ ] A regression test moves a node between two documents and checks `document` on the moved node and on its children.
