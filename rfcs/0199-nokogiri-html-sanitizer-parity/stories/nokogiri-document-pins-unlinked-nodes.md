---
title: "nokogiri-document-pins-unlinked-nodes"
status: blocked
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 8
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: "reparent_node_with's pin sites (xml_node.c:345, :387) are its xmlDocCopyNode arms; waits on nokogiri-libxml2-wasm-export-missing-c-functions"
closed-reason: null
---

## Context

nokogiri keeps every node it unlinks in the document's `unlinked_nodes` set so `dealloc` can free it with the document: `noko_xml_document_pin_node` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c`) is called by `unlink_node` (`ext/nokogiri/xml_node.c:982`), by `reparent_node_with` (`xml_node.c:345`, `:387`) and by `root=` (`xml_document.c:271`). trails has no pin table: `packages/nokogiri/lib/xml/node.ts` `unlink` and `packages/nokogiri/lib/xml/document.ts` `set root` call `xmlUnlinkNode` and stop, so a node unlinked and never re-added is not freed when the document is disposed. `set root` carries `@missingRailsCall noko_xml_document_pin_node` naming this story.

## Acceptance criteria

- [ ] `noko_xml_document_pin_node` is ported at its nokogiri name, and the document frees its pinned nodes that are still parentless when it is disposed, as `dealloc` (`xml_document.c`) does.
- [ ] `Node#unlink`, `reparent_node_with` and `Document#root=` call it where the C does, and the `@missingRailsCall noko_xml_document_pin_node` receipt on `root=` is deleted.
- [ ] A test disposes a document after unlinking a node and shows the node is freed once.
