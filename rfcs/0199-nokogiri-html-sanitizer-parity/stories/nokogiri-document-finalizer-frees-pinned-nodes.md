---
title: "nokogiri-document-finalizer-frees-pinned-nodes"
status: in-progress
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11907
claim: "2026-12-26T22:58:34Z"
assignee: "nokogiri-document-finalizer-frees-pinned-nodes"
blocked-by: null
closed-reason: null
---

## Context

`noko_xml_document_pin_node` keeps unlinked nodes on the document, and nokogiri's `dealloc` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:67-102`) frees each of them before `xmlFreeDoc`, whenever Ruby collects the document.

trails frees them only in `Document#dispose` (`packages/nokogiri/lib/xml/document.ts:614-624`, `deallocNodeI2` at `:680`). A document that is garbage collected without `dispose()` is freed by the finalizer that `libxml2-wasm` registers (`new FinalizationRegistry(free)` in `packages/libxml2-wasm/dist/disposable.mjs:10`). That finalizer frees the `xmlDoc` alone, so the nodes in `unlinkedNodes` stay allocated on the wasm heap.

Found by reading the code while adding the dispose tests in trails#11876; the leak was not measured.

## Acceptance criteria

- [ ] A document collected without `dispose()` runs the same steps as `dealloc`: its pinned, still parentless nodes are freed, then the document.
- [ ] `dispose()` followed by collection frees each node once.
- [ ] A test in `document.trails.test.ts` covers the finalizer path and fails without the change.
