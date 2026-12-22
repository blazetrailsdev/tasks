---
title: "nokogiri-relink-namespace-qname-and-nsdef-arms"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  [
    "nokogiri-libxml2-wasm-export-missing-c-functions",
    "nokogiri-libxml2-wasm-export-free-and-hash-scan",
  ]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11723
claim: "2026-12-22T16:45:03Z"
assignee: "nokogiri-html4-document"
blocked-by: null
closed-reason: null
---

## Context

C `relink_namespace` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:69-160`) runs after every reparent. `packages/nokogiri/lib/xml/node.ts` `relinkNamespace` ports the unprefixed default-namespace search and the `@namespace_inheritance` arm only. Missing: the `xmlSplitQName2` + `xmlNodeSetName` arm for a prefixed name (`prefix:name`), the attribute arm, the redundant-`nsDef` removal against the parent (`prev->next = curr->next`, needs struct writes libxml2-wasm 0.7.1 does not expose), and the trailing re-search of `reparented->ns` and attribute relinking. `test_builder.rb` `test_builder_namespace` / `test_builder_namespace_part_deux` (`namespaces_defined_on`) depend on the nsDef arm.

## Acceptance criteria

- [ ] `relinkNamespace` mirrors every arm of `relink_namespace`, and its `@missingRailsCall xmlSplitQName2` receipt is deleted.
- [ ] `test_builder_namespace` and `test_builder_namespace_part_deux` are ported into `packages/nokogiri/test/xml/test-builder.test.ts`.
