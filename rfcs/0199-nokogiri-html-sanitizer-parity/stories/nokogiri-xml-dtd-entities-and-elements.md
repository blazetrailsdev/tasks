---
title: "Port DTD#entities and DTD#elements"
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

`Nokogiri::XML::DTD#entities` and `#elements` are C readers (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_dtd.c`, `entities` and `elements`): each answers `nil` when the DTD has no such table, else a Hash filled by `xmlHashScan` with `element_copier`. `packages/nokogiri/lib/xml/dtd.ts` ports only `attributes`, over the same `xmlHashScan` and `elementCopier` since trails#11702, so `DTD#elements` reaches `XML::Node#elements` and `#entities` is missing. `XmlDtdStruct` in `packages/nokogiri/lib/extension.ts` needs readers for `elements` (offset 40) and `entities` (offset 48).

## Acceptance criteria

- [ ] `DTD#entities` and `DTD#elements` answer `null` or the Hash, as the C does.
- [ ] `test_entities` and `test_elements` (`vendor/nokogiri/v1.19.7/test/xml/test_dtd.rb`) are ported to `packages/nokogiri/test/xml/test-dtd.test.ts` and run.
