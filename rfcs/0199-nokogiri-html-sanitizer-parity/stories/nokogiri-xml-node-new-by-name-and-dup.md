---
title: "nokogiri-xml-node-new-by-name-and-dup"
status: closed
updated: 2026-11-30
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
closed-reason: "FALSIFIED: parity:api:calls already credits new/dup at replace, addSibling and wrap in packages/nokogiri/lib/xml/node.ts; the receipts were stale (trails#10924)"
---

## Context

`XML::Node#replace` and `#add_sibling` build their text-node pivot with `Nokogiri::XML::Node.new("dummy", document)` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:405-425,1654-1674`), and `#wrap` calls `node_or_tags.dup` (`node.rb:259-285`; `dup` at `:144`). trails' `XmlNode` constructor takes a libxml2 node, not `(name, document)`, and `XmlNode` has no `dup` (only `HTML5::Node` does), so `packages/nokogiri/lib/xml/node.ts` builds the pivot with `document.createElement("dummy")` and casts for `dup`, both receipted `CONVERGEABLE nokogiri-xml-node-new-by-name-and-dup`.

## Acceptance criteria

- [ ] `XML::Node.new(name, document)` is ported and `replace` / `addSibling` call it.
- [ ] `XmlNode#dup(level, newParentDoc)` is ported over libxml2 and `wrap` calls it without a cast.
