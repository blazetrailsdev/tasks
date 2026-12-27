---
title: "nokogiri-gumbo-append-property"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11945
claim: "2026-12-27T17:19:25Z"
assignee: "nokogiri-empty-attribute-value-has-no-text-child"
blocked-by: null
closed-reason: null
---

## Context

`gumbo.c`'s `append_property` (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c:119-180`, called at `:291`) builds an `xmlAttr` and links it after the last one, so adding an attribute costs the same however many the element has, and it never looks for an attribute of the same name. `buildTree` in `packages/nokogiri/lib/gumbo.ts` calls `xmlSetNsProp` instead, which scans the element's attributes on every call and replaces one with the same name and namespace. HTML attribute names are already unique on an element after parsing, so the tree is the same; the cost is quadratic when `max_attributes` is raised.

The port needs three functions `packages/libxml2-wasm` does not export: `xmlIsID`, `xmlAddIDSafe` and `xmlFreeProp`. Without the first two, an `id` attribute would no longer be registered with the document. `packages/libxml2-wasm/wasm/build.sh` rebuilds the wasm from `exported-functions.txt`. `malloc`, `setValue`, `xmlStrdup` and `xmlNewDocText` are already there.

The same rebuild can export `xmlSplitQName3`. C `set` splits the attribute name with it (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:1277`), and `Node#set` in `packages/nokogiri/lib/xml/node.ts` uses `xmlSplitQName2`. Both functions split on the same conditions in the libxml2 the wasm is built from, so the result is the same; `xmlSplitQName2` copies both halves.

## Acceptance criteria

- [ ] `packages/libxml2-wasm` exports `xmlIsID`, `xmlAddIDSafe` and `xmlFreeProp`.
- [ ] `append_property` is ported as `appendProperty` in `packages/nokogiri/lib/gumbo.ts`, and `buildTree` passes the last property to it as C does.
- [ ] The `@missingRailsCall append_property` receipt on `buildTree` is deleted.
- [ ] `packages/libxml2-wasm` exports `xmlSplitQName3`, `Node#set` uses it, and its `@missingRailsCall xmlSplitQName3` receipt is deleted.
