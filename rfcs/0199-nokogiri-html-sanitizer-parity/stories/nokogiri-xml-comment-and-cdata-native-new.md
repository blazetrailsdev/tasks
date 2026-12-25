---
title: "nokogiri-xml-comment-and-cdata-native-new"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri::XML::Comment.new(document, content)` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_comment.c:14-43`) and `Nokogiri::XML::CDATA.new(document, content)` (`ext/nokogiri/xml_cdata.c:14-50`) are each class's own C `new`: `Check_Type(content, T_STRING)`, the document argument checks (Comment takes a Node's `document` or raises `ArgumentError` "first argument must be a XML::Document or XML::Node"; CDATA raises `TypeError` for a non-Node and warns for a non-Document Node), `xmlNewDocComment` / `xmlNewCDataBlock`, `noko_xml_document_pin_node`, `noko_xml_node_wrap(klass, node)`, then the block. `Document#create_comment` and `#create_cdata` call them (`lib/nokogiri/xml/document.rb:307-314`).

trails ported `Node.new`, `Text.new` and `EntityReference.new` in trails#11269 (`packages/nokogiri/lib/xml/node.ts`, `text.ts`, `entity-reference.ts`). `Comment` and `CDATA` would have inherited the `(name, document)` arm of `Node` / `Text` and answered an element or text node, so each carries a constructor typed to a libxml2-wasm node only, receipted `CONVERGEABLE nokogiri-xml-comment-and-cdata-native-new` (`packages/nokogiri/lib/xml/comment.ts`, `cdata.ts`). `Document#createComment` / `#createCdata` (`packages/nokogiri/lib/xml/document.ts`) still build the node inline. libxml2-wasm exports both `xmlNewDocComment` and `xmlNewCDataBlock`, so nothing upstream blocks this.

## Acceptance criteria

- [ ] `new Comment(document, content, block?)` and `new CDATA(document, content, block?)` port the two C bodies line for line, with `Text.new`'s shape for the deprecated-Node arm, and both receipts are deleted.
- [ ] `Document#createComment` and `#createCdata` call them, as `document.rb` does.
- [ ] Tests cover the type checks, the block, and a Node passed as the document, with expected messages taken from ruby 3.3.11 / nokogiri 1.19.x.
- [ ] `nokoXmlDocumentUnwrap` (`packages/nokogiri/lib/xml/node.ts`) raises `TypeError` "wrong argument type String (expected xmlDoc)" for a non-Document, as `TypedData_Get_Struct` does (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:741`), so `new EntityReference("x", "amp")` no longer raises `RuntimeError` "Uninitialized String struct" (trails#11269 review).
