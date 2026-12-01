---
title: "nokogiri-xml-node-wrap-attr-fragment-arms"
status: draft
updated: 2026-12-01
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`noko_xml_node_wrap` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:2414-2454`) maps `XML_ATTRIBUTE_NODE` to `Nokogiri::XML::Attr` and `XML_DOCUMENT_FRAG_NODE` to `Nokogiri::XML::DocumentFragment`, both `Node` subclasses in nokogiri. trails' `Attr` (`packages/nokogiri/lib/xml/attr.ts`) and `DocumentFragment` (`lib/xml/document-fragment.ts`) do not extend `XmlNode`, so `nokoXmlNodeWrap` (`lib/xml/node.ts`) still sends those two types to `XmlNode`. Also unported from the other arms' classes: `DTD#keys`/`#each`/`#html5_dtd?` (`lib/nokogiri/xml/dtd.rb`; needs `external_id`/`system_id` from `xml_dtd.c`), `EntityDecl.new` (`entity_decl.rb`), `ProcessingInstruction#initialize` (`processing_instruction.rb`, `xml_processing_instruction.c`).

## Acceptance criteria

- [ ] `Attr` and `XML::DocumentFragment` extend `XmlNode`, and `nokoXmlNodeWrap` wraps their arms.
- [ ] The listed DTD / EntityDecl / ProcessingInstruction members are ported.
