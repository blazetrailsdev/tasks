---
title: "nokogiri-xml-node-name-is-libxml-node-name"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 7
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: null
closed-reason: null
---

## Context

`XmlNode#name` (`packages/nokogiri/lib/xml/node.ts:375-380`) answers `"#text"` for a libxml2 text node, `"#cdata-section"` for CDATA and `"#node"` otherwise. Nokogiri's `Node#node_name` is libxml2's `node->name` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c`, `rb_xml_node_name`), which is `"text"` for an XML text node, `"comment"` for a comment and `"#cdata-section"` for CDATA: `Nokogiri::XML.fragment("<a/>text<b/>").children.map(&:name)` is `["a", "text", "b"]` on ruby 3.3.11 / nokogiri 1.19.7, and `["a", "#text", "b"]` in trails. Found while porting `DocumentFragment#deconstruct` (trails `nokogiri-top-level-parse-and-small-gaps`).

## Acceptance criteria

- `XmlNode#name` on an XML-document node answers libxml2's `node->name` for every node type (`text`, `comment`, `#cdata-section`, the PI target, the entity name), with no `"#node"` fallback.
- A test pins `Nokogiri::XML.fragment("<a/>text<!--c--><b/>").children.map(&:name)` against the MRI answer.
