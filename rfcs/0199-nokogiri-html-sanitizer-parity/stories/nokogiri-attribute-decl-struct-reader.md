---
title: "nokogiri: read xmlAttribute fields through a real struct reader"
status: done
updated: 2026-12-21
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11689
claim: "2026-12-21T21:49:59Z"
assignee: "nokogiri-attribute-decl-struct-reader"
blocked-by: null
closed-reason: null
---

## Context

`AttributeDecl#default` is `default_value` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_attribute_decl.c:25-33`), which reads `node->defaultValue`. libxml2-wasm exports no `xmlAttribute` accessor and no `getValue`, so trails#11090 added `XmlAttributeStruct.defaultValue` in `packages/nokogiri/lib/extension.ts`. It reads offset 48 through `XmlNodeStruct.nsDef` and `XmlNsStruct.href(ptr + 40)`, two unrelated struct readers. `attribute_type` and `enumeration` (`xml_attribute_decl.c`) are unported for the same reason.

## Acceptance criteria

- [ ] libxml2-wasm (upstream or a patch) exposes `getValue` / `UTF8ToString` or an `xmlAttribute` struct reader, and `XmlAttributeStruct` reads `defaultValue`, `atype` and `tree` through it with no borrowed readers.
- [ ] `AttributeDecl#attributeType` and `#enumeration` are ported.
