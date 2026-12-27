---
title: "nokogiri-xpath-context-node-is-the-attribute"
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

Found in review of trails#11863; the line predates it. `XPathContext.unwrap` (`packages/nokogiri/lib/xml/xpath-context.ts`) uses the host as the context node only when it is a libxml2-wasm `XmlTreeNode`. An attribute's host is an `XmlAttribute`, which is an `XmlNode` but not an `XmlTreeNode`, so it falls to the next arm and the context node becomes the document.

`ext/nokogiri/xml_xpath_context.c` (`vendor/nokogiri/v1.19.7/`) sets the context to the node it is given, attributes included. For the attribute `k` of `<r><a k="v"/></r>`, ruby 3.3.11 / nokogiri 1.19.4 answers `["a"]` for `attr.xpath("..")` and `["document", "r", "a"]` for `attr.xpath("ancestor::node()")`. trails answers `[]` for both.

## Acceptance criteria

- [ ] An XPath evaluated from an XML attribute uses that attribute as its context node, for `XPathContext.new`, `XPathContext#node=` and `Attr#xpath`.
- [ ] `.`, `..`, `ancestor::node()` and `string(.)` from an attribute give Ruby's results, pinned in `packages/nokogiri/test/xml/xpath-context.trails.test.ts` for an XML and an HTML5 document.
