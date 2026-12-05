---
title: "nokogiri: dealloc_node_i2 writes next/prev instead of xmlUnlinkNode"
status: blocked
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: "libxml2-wasm 0.7.2 exposes no heap write (setValue) or xmlNode next/prev setter; waits on nokogiri-libxml2-wasm-export-missing-c-functions"
closed-reason: null
---

## Context

`dealloc_node_i2` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:19-22`) sets `node->next = NULL; node->prev = NULL;` before `xmlAddChild((xmlNodePtr)doc, node)`. libxml2-wasm's `XmlTreeCommonStruct` exposes readers only, so `deallocNodeI2` in `packages/nokogiri/lib/xml/document.ts` calls `xmlUnlinkNode` instead, receipted `@inventedArm xmlUnlinkNode`.

## Acceptance criteria

- [ ] `extension.ts` exposes `next` / `prev` writers for `xmlNode` (wasm32 offsets 24 / 28), and `deallocNodeI2` writes both fields as the C does, with no `xmlUnlinkNode` call and no `@inventedArm`.
