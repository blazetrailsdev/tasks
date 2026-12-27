---
title: "nokogiri: the doctype child of an HTML5 document is an XML::DTD"
status: done
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11917
claim: "2026-12-27T17:19:25Z"
assignee: "nokogiri-empty-attribute-value-has-no-text-child"
blocked-by: null
closed-reason: null
---

## Context

Nokogiri builds an HTML5 doctype with `xmlCreateIntSubset` (`ext/nokogiri/gumbo.c:54`), so the document's first child is an `XML::DTD`. Checked on nokogiri 1.19.4:

    Nokogiri::HTML5("<!DOCTYPE html><p>x").children.first
    # class Nokogiri::XML::DTD, name "html", type 14 (DTD_NODE)

trails keeps the parse5 node, so the same child is a plain `Node` with name `"#documentType"` and type `0` (observed at trails#11912). `nokoXmlNodeWrap` in `packages/nokogiri/lib/xml/node.ts` maps `Node.DTD_NODE` to `XML.DTD`, but `packages/nokogiri/lib/xml/node/parse5.ts` never answers that type for a `#documentType` node.

This blocks a faithful `Sanitize::Transformers::CleanDoctype`, part of the ready story `sanitize-transformers-and-entry`. `clean_doctype.rb:10-18` tests `node.type == Nokogiri::XML::Node::DTD_NODE` and `node.name != "html"`, then calls `node.unlink` and `document.create_internal_subset("html", nil, nil)`. With type `0` the transformer never matches, so a doctype is kept when `allow_doctype` is false.

`nokogiri-gumbo-builds-libxml-tree` replaces the parse5 tree and is the root fix. Its criteria name Text, Comment, CDATA and Attr, not DTD. `nokogiri-html5-document-internal-subset` covers `internal_subset` and `meta_encoding=`, not the child node.

## Acceptance criteria

- [ ] The doctype child of an HTML5 document is an `XML::DTD` whose `type` is `DTD_NODE` and whose `name` is the doctype's name (`"html"`).
- [ ] `unlink` on it removes the doctype from `toHtml()`, and `createInternalSubset("html", null, null)` on the document then adds one back, as `clean_doctype.rb:14-15` needs.
- [ ] Both are tested in `packages/nokogiri/test/html5/`.
