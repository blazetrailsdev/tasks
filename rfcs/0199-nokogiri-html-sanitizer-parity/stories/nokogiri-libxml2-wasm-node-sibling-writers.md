---
title: "nokogiri: dealloc_node_i2 writes next/prev instead of xmlUnlinkNode"
status: done
updated: 2026-12-21
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11689
claim: "2026-12-21T21:49:59Z"
assignee: "nokogiri-attribute-decl-struct-reader"
blocked-by: null
closed-reason: null
---

## Context

`dealloc_node_i2` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:19-22`) sets `node->next = NULL; node->prev = NULL;` before `xmlAddChild((xmlNodePtr)doc, node)`. libxml2-wasm's `XmlTreeCommonStruct` exposes readers only, so `deallocNodeI2` in `packages/nokogiri/lib/xml/document.ts` calls `xmlUnlinkNode` instead, receipted `@inventedArm xmlUnlinkNode`.

## Acceptance criteria

- [ ] `extension.ts` exposes `next` / `prev` writers for `xmlNode` (wasm32 offsets 24 / 28), and `deallocNodeI2` writes both fields as the C does, with no `xmlUnlinkNode` call and no `@inventedArm`.
