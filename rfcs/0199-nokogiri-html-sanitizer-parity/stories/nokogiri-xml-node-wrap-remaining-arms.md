---
title: "nokogiri-xml-node-wrap-remaining-arms"
status: in-progress
updated: 2026-12-01
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 3
pr: trails#10964
claim: "2026-12-01T15:16:44Z"
assignee: "nokogiri-xml-node-wrap-remaining-arms"
blocked-by: null
closed-reason: null
---

## Context

trails#10892 ported `noko_xml_node_wrap`'s class switch (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:2414-2454`) for `Element`, `Text`, `Comment` and `CDATA` (`packages/nokogiri/lib/xml/node.ts`, `nokoXmlNodeWrap`). The other arms fall to `Node`: `EntityReference`, `ProcessingInstruction`, `EntityDecl`, `DTD`, `AttributeDecl`, `ElementDecl` are unported, and trails' `Attr` (`lib/xml/attr.ts`) and `DocumentFragment` are not `XmlNode` subclasses, so `XML_ATTRIBUTE_NODE` / `XML_DOCUMENT_FRAG_NODE` cannot reach them. `XML::CharacterData` (`lib/nokogiri/xml/character_data.rb`) also omits `include Nokogiri::XML::PP::CharacterData` (`lib/nokogiri/xml/pp/character_data.rb`: `inspect`, `pretty_print`), which is unported.

## Acceptance criteria

- [ ] Each remaining switch arm wraps its nokogiri class, porting the class at its nokogiri path where trails calls it.
- [ ] `PP::CharacterData` is ported and included into `CharacterData`.
