---
title: "nokogiri-libxml2-wasm-replace-node"
status: blocked
updated: 2026-12-03
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: ["nokogiri-libxml2-wasm-export-free-and-hash-scan"]
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: "libxml2-wasm 0.7.2 (pinned, latest on npm 2026-12-03) still exports none of the C functions this story needs; waits on the upstream-release / vendored-build route tracked by nokogiri-libxml2-wasm-export-missing-c-functions"
closed-reason: null
---

## Context

`XML::Node#replace_node` is C `replace` → `reparent_node_with(..., xmlReplaceNodeWrapper)` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c`). libxml2-wasm exports no `xmlReplaceNode`, so `XmlNode#replaceNode` (`packages/nokogiri/lib/xml/node.ts`) adds the node as a previous sibling and unlinks the receiver, receipted `@missingRailsCall xmlReplaceNode — CONVERGEABLE nokogiri-libxml2-wasm-replace-node`.

## Acceptance criteria

- [ ] `replaceNode` calls `xmlReplaceNode` once libxml2-wasm exports it (or trails' extension binds it), and the receipt is removed.
