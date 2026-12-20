---
title: "libxml-ruby-node-base-uri-xml-base"
status: draft
updated: 2026-12-20
rfc: "0321-libxml-ruby"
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

`Node#base_uri` (vendor/libxml-ruby/6.0.0/ext/libxml/ruby_xml_node.c:382-400) calls `xmlNodeGetBase(doc, node)`. That function resolves `xml:base` on the node and its ancestors against the document URL. libxml2-wasm 0.7.2 exports no `xmlNodeGetBase`, so packages/libxml-ruby/lib/node.ts `baseUri` reads only `doc->URL`, through raw struct offsets (`XmlNsStruct.next(xdoc + 72)` / `href(xdoc + 64)`). For `<a xml:base="http://x.org/"><b/></a>` it returns `null` where Ruby returns the base.

## Acceptance criteria

- [ ] `Node#baseUri` honours `xml:base` on the node and its ancestors, as `xmlNodeGetBase` does. Either bind the libxml2 export or port its walk.
- [ ] Replace the raw-offset read with an exported accessor, or keep it behind a receipted struct accessor like nokogiri/lib/extension.ts `XmlDocStruct`.
- [ ] Add a test in packages/libxml-ruby/test/libxml-ruby.trails.test.ts covering an `xml:base` ancestor.
- [ ] Remove the `CONVERGEABLE libxml-ruby-node-base-uri-xml-base` receipt.
