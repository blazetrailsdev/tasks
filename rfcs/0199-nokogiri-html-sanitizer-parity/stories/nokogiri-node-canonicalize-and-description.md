---
title: "nokogiri-node-canonicalize-and-description"
status: blocked
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-html4-document-and-fragment"]
deps-rfc: []
est-loc: 80
priority: 8
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: "Node#description waits on nokogiri-html4-document-and-fragment; canonicalize shipped in trails#11090"
closed-reason: null
---

## Context

`XML::Node#canonicalize` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1545-1552`) delegates to `Document#canonicalize` with a node-subtree block, and `#description` (`node.rb:1304-1308`) reads `HTML4::ElementDescription[name]`. trails ports neither `Document#canonicalize` nor `HTML4::ElementDescription`, so both were left out of `nokogiri-xml-node-remaining-methods`, as was `#parse` (tracked by `nokogiri-xml-node-parse-in-context`).

## Acceptance criteria

- [ ] `Document#canonicalize` is ported over libxml2-wasm's `c14n`, and `XmlNode#canonicalize` on it.
- [ ] `XmlNode#description` is ported once `HTML4::ElementDescription` is (see `nokogiri-html4-document-and-fragment`).
