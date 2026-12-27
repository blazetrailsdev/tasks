---
title: "nokogiri: internal_subset and meta_encoding= on an HTML5 document"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-gumbo-builds-libxml-tree
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11935
claim: "2026-12-27T13:00:27Z"
assignee: "nokogiri-entity-reference-new-on-html5-document"
blocked-by: null
closed-reason: null
---

## Context

`HTML4::Document#meta_encoding=` reads `internal_subset` when the document has no encoding meta tag
(`vendor/nokogiri/v1.19.7/lib/nokogiri/html4/document.rb:36-55`, `dtd.html5_dtd?`). `HTML5::Document`
inherits it since trails#11759. In nokogiri the call works, because `ext/nokogiri/gumbo.c` builds a libxml2
document with an internal subset, and `internal_subset` answers `xmlGetIntSubset`
(`ext/nokogiri/xml_node.c`, `internal_subset`).

In trails `Node#internalSubset` (`packages/nokogiri/lib/xml/node.ts`) takes the `isParse5Node` arm for an HTML5
document, and `getIntSubset` in `packages/nokogiri/lib/xml/node/parse5.ts` raises
`NotImplementedError: xmlGetIntSubset`. So this raises, with or without a doctype:

    const doc = HTML5.Document.parse("<!DOCTYPE html><p>x");
    doc.metaEncoding = "UTF-8";

`nokogiri-gumbo-builds-libxml-tree` removes the stub with the rest of the parse5 arms, but neither its context
nor its acceptance criteria name `internal_subset`.

## Acceptance criteria

- [ ] `internalSubset` of an HTML5 document answers its `DTD`, or `null` when the input had no doctype, through
      the libxml2 arm of `Node#internalSubset`. No parse5 implementation is added.
- [ ] `metaEncoding =` on an HTML5 document without a meta tag inserts `<meta charset="...">` first in `<head>`
      when the doctype is HTML5, and `<meta http-equiv="Content-Type" content="text/html; charset=...">` when
      there is no doctype. Both are tested.
