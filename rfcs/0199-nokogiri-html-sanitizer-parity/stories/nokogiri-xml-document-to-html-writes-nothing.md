---
title: "nokogiri-xml-document-to-html-writes-nothing"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11702
claim: "2026-12-22T10:50:38Z"
assignee: "nokogiri-libxml2-wasm-export-free-and-hash-scan"
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri::XML::Document#to_html` on an XML document answers the document serialized as HTML: `test_manually_adding_reference_entities` (`vendor/nokogiri/v1.19.7/test/xml/test_document.rb:1183-1193`) builds `<bar>foo&#8217;</bar>` with `Element.new`, `Text.new` and `EntityReference.new` and asserts `d.to_html` matches `/&#8217;/`. In trails `XML::Node#toHtml` (`packages/nokogiri/lib/xml/node.ts`, `toFormat` → `serialize` → `nativeWriteTo`) calls `xmlSaveToIO(handler, encoding, SaveOptions.DEFAULT_HTML)` then `xmlSaveTree(savectx, this.pointerId)`, and on libxml2-wasm 0.7.2 that writes an empty string when the node is an `XML_DOCUMENT_NODE`:

- `Document.parse("<a>x<b/></a>").toHtml()` is `""`; `.toXml()` is the full document; `.root.toHtml()` is `"<a>x<b></b></a>"`.
- The same document built by hand with an entity reference: `toXml()` is `<?xml version="1.0"?>\n<bar>&#8217;</bar>\n`, `toHtml()` is `""`.

So the constructors are right and the gap is the HTML save of a document node. The test is ported and parked `it.skip` under `// BLOCKED: nokogiri-xml-document-to-html-writes-nothing` in `packages/nokogiri/test/xml/test-document.test.ts`.

## Acceptance criteria

- [ ] `XML::Document#toHtml` on an XML document answers what ruby 3.3.11 / nokogiri 1.19.x answers for the same document (check against Ruby, which is on `PATH`).
- [ ] "manually adding reference entities" runs unskipped.
- [ ] If the cause is libxml2-wasm's build of `xmlSaveTree` / `htmlNodeDumpFormatOutput`, that is recorded here with the libxml2 `file:line`, and the story is blocked on `nokogiri-libxml2-wasm-export-missing-c-functions` rather than worked around.
