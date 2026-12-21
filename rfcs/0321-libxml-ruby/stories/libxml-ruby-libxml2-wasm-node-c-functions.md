---
title: "libxml-ruby-libxml2-wasm-node-c-functions"
status: draft
updated: 2026-12-20
rfc: "0321-libxml-ruby"
cluster: null
packages: []
deps: ["nokogiri-libxml2-wasm-export-free-and-hash-scan"]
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

packages/libxml-ruby/lib/node.ts stands in for libxml2 C functions that libxml2-wasm 0.7.2 does not export (libxml2-wasm/lib/libxml2raw.d.mts). Each of these members is receipted `CONVERGEABLE libxml-ruby-libxml2-wasm-node-c-functions`:

- `append` → `xmlNodeAddContent` (ruby_xml_node.c:540)
- `isEmpty` / `isBlank` → `xmlIsBlankNode` (:710)
- `spacePreserve` get/set → `xmlNodeGetSpacePreserve` / `xmlNodeSetSpacePreserve` (:1271, :1280)
- `toString` → `xmlNodeDumpOutput` with `level` / `encoding` (:604-660)
- `content=` → `xmlEncodeSpecialChars` (:460)
- `baseUri` → `xmlNodeGetBase` / `xmlBuildURI` (:393), plus the raw `doc->URL` offset read

## Acceptance criteria

- [ ] Bind each listed libxml2 function (extend the libxml2-wasm bindings in packages/nokogiri/lib/extension.ts) and call it from the matching node.ts member in place of the JS stand-in.
- [ ] `toString` accepts the `level` and `encoding` options of `rxml_node_to_s`.
- [ ] Remove every `CONVERGEABLE libxml-ruby-libxml2-wasm-node-c-functions` receipt.
