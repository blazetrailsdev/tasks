---
title: "nokogiri-gumbo-builds-libxml-tree"
status: draft
updated: 2026-12-10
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

`gumbo.c` builds a libxml2 tree from the gumbo parse (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c`, `build_tree` via `xmlNewDocNode` / `xmlNewDocText` / `xmlNewDocComment`), so every HTML5 node is an ordinary `XML::Node` over libxml and wraps through `noko_xml_node_wrap`'s class switch (`XML::Text`, `XML::Comment`, `XML::Attr`, …). trails keeps the parse5 tree instead: `packages/nokogiri/lib/xml/node/parse5.ts` (trails#11321) answers each `XML::Node` C primitive over a parse5 `_node`, behind an `isParse5Node` arm in `lib/xml/node.ts`, and every parse5 node is wrapped as `HTML5::Node`, so a text node does not reach `XML::Text#content=` (`xml/text.rb:6`) and `XML::Node#content=` carries an invented parse5 text arm.

## Acceptance criteria

- [ ] `Gumbo.parse` / `Gumbo.fragment` build a libxml2 tree from parse5's output, as `gumbo.c` does.
- [ ] `lib/xml/node/parse5.ts` and every `isParse5Node` arm in `lib/xml/node.ts` are deleted.
- [ ] HTML5 nodes wrap through the libxml class switch (Text, Comment, CDATA, Attr).
