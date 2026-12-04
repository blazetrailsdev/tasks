---
title: "nokogiri-xml-dtd-attributes"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 8
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri::XML::DTD#attributes` is a C method (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_dtd.c`, `attributes`) answering a Hash of the DTD's `AttributeDecl`s by name; `DTD#keys` and `DTD#each` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/dtd.rb:14-22`) read it. `packages/nokogiri/lib/xml/dtd.ts` ports `keys` / `each` (trails#11005) but has no `attributes` of its own, so they reach `XmlNode#attributes` (`packages/nokogiri/lib/xml/node.ts`), which reads `attributeNodes`, a method `DTD` undefines (`dtd.rb:8`). `DTD#entities`, `#elements` and `#notations` are the sibling C readers.

## Acceptance criteria

- `DTD#attributes` answers the DTD's attribute declarations keyed by name, as `xml_dtd.c` does.
- `test_dtd.rb`'s `test_attributes`, `test_keys` and `test_each` are ported and run.
