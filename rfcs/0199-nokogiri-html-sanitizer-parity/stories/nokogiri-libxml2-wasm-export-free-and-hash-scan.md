---
title: "nokogiri: export xmlFreePropList, xmlFreeNs, xmlHashScan from the vendored libxml2-wasm"
status: draft
updated: 2026-12-21
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The vendored libxml2-wasm build (`packages/nokogiri/wasm/exported-functions.txt`, trails#11647) still lacks three functions Nokogiri's ext calls:

- `xmlFreePropList` and `xmlFreeNs`, in `dealloc_node_i2` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:10,13`); trails' `deallocNodeI2` in `packages/nokogiri/lib/xml/document.ts` carries `@missingRailsCall` receipts for both.
- `xmlHashScan`, in `DTD#entities` / `notations` / `attributes` / `elements` (`ext/nokogiri/xml_dtd.c:53,76,99,122`); trails' `DTD#attributes` (`packages/nokogiri/lib/xml/dtd.ts`) walks the hash by hand.

## Acceptance criteria

- [ ] `exported-functions.txt` adds `_xmlFreePropList`, `_xmlFreeNs` and `_xmlHashScan`. `build.sh` regenerates the patch, and the `libxml2-wasm` workflow is green.
- [ ] `extension.ts` seats all three on `Nokogiri.LibXml2`.
- [ ] `deallocNodeI2` and `DTD#attributes` call them as the C does, and their `@missingRailsCall` receipts are removed.
