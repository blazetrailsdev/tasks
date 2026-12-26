---
title: "nokogiri-gumbo-builds-libxml-tree"
status: claimed
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-26T22:58:34Z"
assignee: "nokogiri-document-finalizer-frees-pinned-nodes"
blocked-by: null
closed-reason: null
---

## Context

`gumbo.c` builds a libxml2 tree from the gumbo parse (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c`, `build_tree` via `xmlNewDocNode` / `xmlNewDocText` / `xmlNewDocComment`), so every HTML5 node is an ordinary `XML::Node` over libxml and wraps through `noko_xml_node_wrap`'s class switch (`XML::Text`, `XML::Comment`, `XML::Attr`, …). trails keeps the parse5 tree instead: `packages/nokogiri/lib/xml/node/parse5.ts` (trails#11321) answers each `XML::Node` C primitive over a parse5 `_node`, behind an `isParse5Node` arm in `lib/xml/node.ts`, and every parse5 node is wrapped as `HTML5::Node`, so a text node does not reach `XML::Text#content=` (`xml/text.rb:6`) and `XML::Node#content=` carries an invented parse5 text arm.

trails#11684 made `HTML5::Document` extend `XML::Document` and wrapped parse5 nodes through `nokoXmlNodeWrap` (Text, Element, Comment, CDATA). Five gaps remain because the tree is still parse5:

- `XML::Document#canonicalize` and `#do_xinclude` work on an HTML5 document in Nokogiri (`ext/nokogiri/xml_document.c`, `rb_xml_document_canonicalize`; `ext/nokogiri/xml_node.c`, `_noko_xml_node_process_xinclude_subtree`). trails raises `NotImplementedError` from `c14nExecute` and `xincludeProcessTreeFlags` in `lib/xml/node/parse5.ts`.
- `XML::Document#root=` copies a root from any other document (`ext/nokogiri/xml_document.c:280-281`). trails raises `ArgumentError` when one tree is parse5 and the other libxml2.
- `XML::DocumentFragment.new(html5_doc, "<p></p>")` parses its tags with libxml2 (`lib/nokogiri/xml/document_fragment.rb:85-102`) and appends those nodes to a parse5 fragment.
- The parent of a `<template>` content child is the `<template>` element in Nokogiri, because `build_tree` adds the children to it (`ext/nokogiri/gumbo.c:244`). trails answers the parse5 content fragment, wrapped as an `XML::DocumentFragment`.
- `XML::Node#parse` and `#<=>` (`lib/nokogiri/xml/node.rb:1121`, `:1393`) raise `NotImplementedError` on an HTML5 node, from `parseInNodeContext` and `cmpNodes` in `lib/xml/node/parse5.ts` (trails#11876). `XML::DocumentFragment.new(html5_doc, tags, ctx)` with an HTML5 `ctx` raises for the same reason; Nokogiri answers `context.parse(tags, options)` (`lib/nokogiri/xml/document_fragment.rb:98-102`). The "parse in context of foreign namespace" test in `test/html5/test-api.test.ts` is skipped on this story.

## Acceptance criteria

- [ ] `Gumbo.parse` / `Gumbo.fragment` build a libxml2 tree from parse5's output, as `gumbo.c` does.
- [ ] `lib/xml/node/parse5.ts` and every `isParse5Node` arm in `lib/xml/node.ts` are deleted.
- [ ] HTML5 nodes wrap through the libxml class switch (Text, Comment, CDATA, Attr).
- [ ] `canonicalize`, `do_xinclude`, `root=` across documents, and `XML::DocumentFragment.new(html5_doc, tags)` work on an HTML5 document, and a `<template>` content child's `parent` is the `<template>`.
- [ ] `Node#parse`, `Node#<=>` and `XML::DocumentFragment.new(html5_doc, tags, ctx)` work on HTML5 nodes, and "parse in context of foreign namespace" runs un-skipped.
- [ ] An HTML5 document has a libxml2 internal subset, and "replacing internal subset" in `packages/nokogiri/test/xml/test-document.test.ts` runs un-skipped (`vendor/nokogiri/v1.19.7/test/xml/test_document.rb:285-298`).
