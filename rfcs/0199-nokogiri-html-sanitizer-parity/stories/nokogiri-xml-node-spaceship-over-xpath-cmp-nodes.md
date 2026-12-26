---
title: "nokogiri-xml-node-spaceship-over-xpath-cmp-nodes"
status: in-progress
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11876
claim: "2026-12-26T02:15:03Z"
assignee: "nokogiri-gumbo-builds-libxml-tree"
blocked-by: null
closed-reason: null
---

## Context

`XML::Node#<=>` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1393-1398`) returns `nil` for a non-Node or a node of another document, else calls the private C `compare` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:2181-2188`), which is `xmlXPathCmpNodes(other, node)`. `packages/nokogiri/lib/xml/node.ts` ports neither, and `packages/libxml2-wasm` does not export `xmlXPathCmpNodes`.

Until it is ported, the test of `nokogiri-html4-document-title-accessors` in `packages/nokogiri/test/html4/test-document.test.ts` stands in for `<=>` with a local `compare` function that reads document order from `xpath("//node()")`, in the port of `test_title=` (`vendor/nokogiri/v1.19.7/test/html4/test_document.rb:166`).

## Acceptance criteria

- [ ] `packages/libxml2-wasm` exports `xmlXPathCmpNodes`.
- [ ] `Node#<=>` and `compare` are ported in `packages/nokogiri/lib/xml/node.ts`, method by method, including both `nil` arms.
- [ ] `test_spaceship` and `test_incorrect_spaceship` of `vendor/nokogiri/v1.19.7/test/xml/test_node.rb` are ported under their names.
- [ ] The local `compare` in `packages/nokogiri/test/html4/test-document.test.ts`, if it has landed, is deleted and the test calls the ported method.
