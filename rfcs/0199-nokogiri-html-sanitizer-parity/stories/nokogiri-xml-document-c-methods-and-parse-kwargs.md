---
title: "nokogiri: XML::Document C-side methods and parse kwargs (unblocks test_document.rb skips)"
status: blocked
updated: 2026-12-02
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  [
    "nokogiri-libxml2-wasm-nsdef-write-and-create-int-subset",
    "nokogiri-libxml2-wasm-export-missing-c-functions",
  ]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11011
claim: "2026-12-02T14:26:39Z"
assignee: "nokogiri-version-info-to-hash-and-xpath-error-str1"
blocked-by: "trails#11011 ports every member libxml2-wasm 0.7.2 can back; remove_namespaces!, create_internal_subset and cross-document root= wait on nokogiri-libxml2-wasm-nsdef-write-and-create-int-subset and nokogiri-libxml2-wasm-export-missing-c-functions"
closed-reason: null
---

## Context

Porting the second half of `vendor/nokogiri/v1.19.7/test/xml/test_document.rb` (`:671-1346`) into `packages/nokogiri/test/xml/test-document.test.ts` (trails#10996, story `nokogiri-port-test-document-rb-2`) left these tests parked as `it.skip` under `// BLOCKED: nokogiri-xml-document-c-methods-and-parse-kwargs`, each on an `XML::Document` member `packages/nokogiri/lib/xml/document.ts` does not have yet. `parity:api` scores `xml/document.rb` at 100% because the C-defined members (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:806-818`) are outside its denominator.

- `Document.parse` keyword arguments `url:`, `encoding:`, `options:` (`lib/nokogiri/xml/document.rb:44-49`): "url kwarg", "strict document throws syntax error", both "raises exception on parse error with kwargs".
- `Document#root=` (`xml_document.c:811`, `rb_xml_document_root_set`), with its `TypeError` "root must be a Nokogiri::XML::Element" and `ArgumentError` "expected Nokogiri::XML::Node but received ..." arms: the five `#root=` tests. The non-element test also needs `create_internal_subset`.
- `Document#name` answering `"document"` (`document.rb:317-319`) and `undef_method :parent` (`document.rb:434`): "document name", "document parent".
- `Document#remove_namespaces!` (`xml_document.c:818`) and `Node#attribute_with_ns` reads of a prefixed attribute (`node["c:attr"]`): "remove namespaces".
- `Node#path` on a document (`"/"`): "#path should return '/'".
- `Document#to_xml(indent:)` and `Node#write_xml_to` on a document (`test_document.rb:657-669`): "to xml with indent" and "write xml to with indent" are not ported yet; port them here.
- `decorate!` reaching `Attr` and `NodeSet` results of a search (`document.rb:410-420`, `test/helper.rb:314-318`): "attribute decoration", "subset is decorated", "decorator is applied".
- A node found twice answers the same wrapper, so a method defined on one result is on the next (`noko_xml_node_wrap`'s `_private` cache): "singleton methods".
- `Document.new.search` / `css` / `xpath` on a document with no root: "search on empty documents".
- `url ||= string_or_io.respond_to?(:path) ? string_or_io.path : nil` (`document.rb:64`) reads `path` as a property, so a ruby-compat `File` (whose `path` is a method) seats the function's source text as the url; and `read_io` of a binary-mode `File` hands bytes to `xmlReadString`: "parse can take io", "parse works with an object that responds to path".
- `Node#canonicalize` (`xml_document.c:815`): "parse io raising a non standard error does not leave a stale error handler".

## Acceptance criteria

- [ ] Each member above is ported at its nokogiri name, citing the `document.rb` / `xml_document.c` line.
- [ ] Every `// BLOCKED: nokogiri-xml-document-c-methods-and-parse-kwargs` test in `packages/nokogiri/test/xml/test-document.test.ts` is unskipped and passes with its nokogiri name unchanged.
