---
title: "nokogiri-top-level-parse-and-small-gaps"
status: in-progress
updated: 2026-12-02
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 250
priority: 4
pr: trails#11005
claim: "2026-12-02T10:26:42Z"
assignee: "nokogiri-top-level-parse-and-small-gaps"
blocked-by: null
closed-reason: null
---

## Context

Remaining small `parity:api --package nokogiri` gaps: `xml.rb` 0/3 (`Nokogiri::XML()`, `XML.parse`, `XML.fragment`), `css.rb` 1/2 (`CSS.parse`), `css/tokenizer.rb` 7/9 (`filename`, `scan`), `class_resolver.rb` 0/1 and `xml/builder.rb` (`related_class`), `html5/document.rb` 10/12 (`read_io`, `read_memory`), `xml/document_fragment.rb` 15/17 (`deconstruct`, `namespace_declarations`), `xml/dtd.rb` 0/2 (`keys`, `each`), `xml/entity_reference.rb` 0/2, `xml/processing_instruction.rb` 0/1, and `inspect_attributes` on `Attr`/`Document`/`Namespace`/`Node` (`PP::Node`). `html5.rb` (4) is `nokogiri-html5-module-mirrors-html5-rb` / `nokogiri-html5-reencode` (RFC 0154); DTD/EntityReference/PI class seating is `nokogiri-xml-node-wrap-remaining-arms`. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] Each listed method is ported at its nokogiri path (excluding the ones owned by the named stories).
