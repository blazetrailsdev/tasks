---
title: "nokogiri-libxml2-wasm-replace-node"
status: draft
updated: 2026-11-30
rfc: "0199-nokogiri-html-sanitizer-parity"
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

`XML::Node#replace_node` is C `replace` → `reparent_node_with(..., xmlReplaceNodeWrapper)` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c`). libxml2-wasm exports no `xmlReplaceNode`, so `XmlNode#replaceNode` (`packages/nokogiri/lib/xml/node.ts`) adds the node as a previous sibling and unlinks the receiver, receipted `@missingRailsCall xmlReplaceNode — CONVERGEABLE nokogiri-libxml2-wasm-replace-node`.

## Acceptance criteria

- [ ] `replaceNode` calls `xmlReplaceNode` once libxml2-wasm exports it (or trails' extension binds it), and the receipt is removed.
