---
title: "nokogiri: noko_xml_namespace_wrap answers the cached wrapper for an xmlNs pointer"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

`noko_xml_namespace_wrap` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_namespace.c:142-163`) returns the Ruby object already stored in `c_namespace->_private` when there is one, and stores the new wrapper there otherwise, so `node.namespace.equal?(node.namespace)` and a namespace read from two nodes is one object.

trails' `nokoXmlNamespaceWrap` (`packages/nokogiri/lib/xml/node.ts:1041-1051`) builds a `new Namespace(...)` on every call, so `node.namespace !== node.namespace`. Found while porting `PP::Node#inspect` in trails#11275: an identity assertion on a namespace had to be dropped from `packages/nokogiri/test/xml/node.trails.test.ts`. The node wrapper already caches by pointer (`nokogiri-xml-node-wrap-identity-cache`, done) and attributes have `nokogiri-xml-attr-wrapper-identity`; namespaces have nothing.

## Acceptance criteria

- `nokoXmlNamespaceWrap` answers the existing wrapper for an `xmlNs` pointer it has already wrapped, in the per-document cache the node wrapper uses, as `xml_namespace.c:142-144` reads `_private`.
- `node.namespace === node.namespace`, and the same namespace reached through `namespaceDefinitions`, `namespaceScopes` and `document.root.namespace` is one object.
- A test in `packages/nokogiri/test/xml/` pins the identity; no existing namespace test regresses.
