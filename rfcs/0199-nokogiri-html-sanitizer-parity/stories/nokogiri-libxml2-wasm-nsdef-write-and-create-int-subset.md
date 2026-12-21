---
title: "nokogiri-libxml2-wasm-nsdef-write-and-create-int-subset"
status: blocked
updated: 2026-12-03
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: ["nokogiri-libxml2-wasm-export-free-and-hash-scan"]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: "libxml2-wasm 0.7.2 (pinned, latest on npm 2026-12-03) still exports none of the C functions this story needs; waits on the upstream-release / vendored-build route tracked by nokogiri-libxml2-wasm-export-missing-c-functions"
closed-reason: null
---

## Context

trails#(nokogiri-xml-document-c-methods-and-parse-kwargs) ported `XML::Document#root=`, `#canonicalize`, `Node#path`, `#attribute_with_ns` and the `Document.parse` kwargs, and left two `packages/nokogiri/test/xml/test-document.test.ts` tests parked on libxml2-wasm 0.7.2, which exports neither the C function nor a heap write they need (`node_modules/libxml2-wasm/lib/libxml2raw.mjs`; `libxml2.mjs` exports struct getters only, `getValueFunc`, and keeps the Emscripten module private):

- "remove namespaces" (`vendor/nokogiri/v1.19.7/test/xml/test_document.rb`, `test_remove_namespaces`): `Document#remove_namespaces!` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:194-226`, `:520-527`) is `recursively_remove_namespaces_from_node`, which writes `node->nsDef = NULL` and `property->ns = NULL`. `xmlSetNs(node, NULL)` covers the element's own `ns`, but nothing reachable from `Nokogiri.LibXml2` can clear `nsDef`. `Document#removeNamespacesBang` is not ported.
- "raises an exception when assigning a non-element node as the root" (`#root=`): needs `Node#create_internal_subset` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:851-877`), which calls `xmlCreateIntSubset`; libxml2-wasm exports only `xmlGetIntSubset`. `Document#root=`'s `TypeError` arm is ported (`packages/nokogiri/lib/xml/document.ts`, `set root`) and untested.

A third, "supports moving nodes across documents", is parked on `nokogiri-libxml2-wasm-export-missing-c-functions` (`_xmlDocCopyNode`); `set root` raises `Could not reparent node (xmlDocCopyNode)` on that arm and carries `@missingRailsCall xmlDocCopyNode`.

## Acceptance criteria

- [ ] A libxml2-wasm release (upstream PR, or a vendored build) exports `_xmlCreateIntSubset` and a way to write `xmlNode.nsDef` / `xmlAttr.ns` (a struct setter, or the module's `setValue`).
- [ ] `Document#removeNamespacesBang` is ported from `xml_document.c:194-226` and `Node#createInternalSubset` from `xml_node.c:851-877`.
- [ ] Both `// BLOCKED: nokogiri-libxml2-wasm-nsdef-write-and-create-int-subset` tests are unskipped and pass with their nokogiri names unchanged.
