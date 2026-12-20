---
title: "nokogiri: HTML5 text nodes are XML::Text (un-skip noscript tests)"
status: draft
updated: 2026-12-20
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/nokogiri/test/html5/test-api.test.ts` skips "parse noscript as text in head", "parse noscript as text in body" and "parse noscript fragment as text". They fail because a parse5 text child of `<noscript>` is not an instance of `Nokogiri::XML::Text`; Ruby asserts `assert_kind_of(Nokogiri::XML::Text, ...)` at `nokogiri/test/html5/test_api.rb:150-191`. Neither `html5-document-extends-xml-document-chain` nor `nokogiri-html5-node-is-a-prepended-module-over-a-tree-agnostic-xml-node` names this in its acceptance criteria.

## Acceptance criteria

- [ ] A text node from an HTML5 parse is `instanceof XML.Text`.
- [ ] The three noscript tests are un-skipped and pass.
