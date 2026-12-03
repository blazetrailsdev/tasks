---
title: "Nokogiri XPath results wrap through noko_xml_node_wrap"
status: in-progress
updated: 2026-12-03
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 7
pr: trails#11058
claim: "2026-12-03T17:11:43Z"
assignee: "loofah-text-behavior-text-accessor-and-newline-scrubber"
blocked-by: null
closed-reason: null
---

## Context

Nokogiri's XPath results go through `noko_xml_node_wrap` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_xpath_context.c`, `xpath2ruby` → `noko_xml_node_set_wrap` → `noko_xml_node_wrap`, `ext/nokogiri/xml_node_set.c`). So `doc.at_xpath("//text()")` answers a `Nokogiri::XML::Text`, the node cache gives the same wrapper as `children`, and `decorate` runs.

trails' `XPathContext#wrap` (`packages/nokogiri/lib/xml/xpath-context.ts:417-429`) builds `new XMLNode(node, doc)` / `new Attr(node, doc)` directly. Every libxml2 result is therefore a plain `XmlNode`: no class switch, no cache, no decorate. Found in trails#10964, where `doc.root.atXpath("text()").inspect` was undefined because the result was not a `Text`.

## Acceptance criteria

- [ ] For a libxml2 node, `XPathContext#wrap` answers `nokoXmlNodeWrap(null, node._nodePtr, document)`, so XPath results carry their nokogiri class and cached identity.
- [ ] A test asserts `atXpath("text()")` is a `Text` and is the same object as the matching `children` entry.
