---
title: "nokogiri-libxml2-wasm-replace-node"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: ["nokogiri-libxml2-wasm-export-free-and-hash-scan"]
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11723
claim: "2026-12-22T16:45:03Z"
assignee: "nokogiri-html4-document"
blocked-by: null
closed-reason: null
---

## Context

`XML::Node#replace_node` is C `replace` → `reparent_node_with(..., xmlReplaceNodeWrapper)` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c`). libxml2-wasm exports no `xmlReplaceNode`, so `XmlNode#replaceNode` (`packages/nokogiri/lib/xml/node.ts`) adds the node as a previous sibling and unlinks the receiver, receipted `@missingRailsCall xmlReplaceNode — CONVERGEABLE nokogiri-libxml2-wasm-replace-node`.

## Acceptance criteria

- [ ] `replaceNode` calls `xmlReplaceNode` once libxml2-wasm exports it (or trails' extension binds it), and the receipt is removed.
