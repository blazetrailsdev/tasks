---
title: "Nokogiri XML::Attr reads return the cached wrapper"
status: draft
updated: 2026-11-30
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`XML::Node#attribute` / `#attributes` (`packages/nokogiri/lib/xml/node.ts`, `get attributes`) build a fresh attr object on every read, so two reads of one libxml attribute are neither `===` nor deep-equal. Nokogiri wraps an `xmlAttr` once per document through the node cache (`noko_xml_node_wrap`), so `children.first.attribute("name") == children.attr("name")` holds (`vendor/nokogiri/v1.19.7/test/xml/test_node_set.rb:132-157`). trails#10936 compares `.value` in those two tests as a workaround.

## Acceptance criteria

- [ ] Attribute reads return the cached `XML::Attr` wrapper for the same `xmlAttr` (via `nodeCaches`), so repeated reads are identical.
- [ ] `test-node-set.test.ts` "#attr on XML gets attribute from first node" and "#attribute with no args gets attribute from first node" compare the attrs themselves, as Rails does.
