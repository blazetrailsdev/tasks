---
title: "nokogiri: port Node#dup over xmlDocCopyNode"
status: draft
updated: 2026-12-21
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri::XML::Node#dup` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c` `duplicate_node`, `xmlDocCopyNode` at :1050) is ported as a `NotImplementedError` arm for libxml2 nodes at `packages/nokogiri/lib/xml/node.ts` `dup`. trails#11647 vendored a libxml2-wasm build that exports `xmlDocCopyNode` on `Nokogiri.LibXml2`. Converge `dup` to the C body: copy with `xmlDocCopyNode(node, new_parent_doc, level)`, raise `RuntimeError` "Could not duplicate node" (check the C) on NULL, pin into the document, and wrap through `noko_xml_node_wrap`. `NodeSet#wrap` (`lib/nokogiri/xml/node_set.rb:330`) depends on it through `Node#wrap`.

## Acceptance criteria

- [ ] `Node#dup` on a libxml2 node mirrors `duplicate_node` in `xml_node.c`, with no `NotImplementedError` arm.
- [ ] The `@missingRailsCall xmlDocCopyNode` receipt on `node.ts` `dup` is removed.
- [ ] `test-node-set.test.ts` "wraps each node within a dup of the Node argument" runs unskipped.
