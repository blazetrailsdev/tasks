---
title: "nokogiri-node-get-calls-xml-get-prop"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: ["nokogiri-libxml2-wasm-export-free-and-hash-scan"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11723
claim: "2026-12-22T16:45:03Z"
assignee: "nokogiri-html4-document"
blocked-by: null
closed-reason: null
---

## Context

`Node#get` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:1304-1344`) reads an attribute's value through three libxml2 calls: `xmlGetNsProp` for a prefixed name whose prefix resolves, `xmlGetProp` for a prefixed name whose prefix does not, and `xmlGetNoNsProp` for an unprefixed name. libxml2-wasm 0.7.2 exports none of them (`node_modules/libxml2-wasm/lib/libxml2raw.mjs`), so `packages/nokogiri/lib/xml/node.ts` `get` substitutes `xmlHasNsProp` on all three arms and reads the value off the attribute node, under `@missingRailsCall` receipts naming this story. The substitution differs where `xmlGetProp` matches an attribute in any namespace (`xmlHasNsProp(node, name, NULL)` matches only an attribute in no namespace), and where `xmlHasNsProp` answers a DTD `XML_ATTRIBUTE_DECL` default, which `get` then reads as an `XmlAttribute`.

## Acceptance criteria

- [ ] A libxml2-wasm release (upstream PR, or a vendored build) exports `_xmlGetNsProp`, `_xmlGetProp` and `_xmlGetNoNsProp`, and `packages/nokogiri/lib/extension.ts` seats them on `Nokogiri.LibXml2`.
- [ ] `Node#get` calls the three functions on the arms `xml_node.c:1318-1335` does, and its `@missingRailsCall` receipts are deleted.
- [ ] A test covers a DTD-defaulted attribute and a prefixed name with an undeclared prefix.
