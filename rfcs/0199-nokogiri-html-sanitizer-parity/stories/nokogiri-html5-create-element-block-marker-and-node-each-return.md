---
title: "HTML5 createElement reads its block via rbBlockGivenP; XmlNode#each returns attribute_nodes"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: 8
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: null
closed-reason: null
---

## Context

Two small shapes left after trails#10924:

- `HTML5::Document#createElement` (`packages/nokogiri/lib/html5/document.ts`) reads its block with `typeof contentsOrAttrs.at(-1) === "function"`. `XML::Document#createElement` (`packages/nokogiri/lib/xml/document.ts`) reads the `&block` off the `*contents_or_attrs` splat with `rbBlockGivenP`, as CLAUDE.md § "A private generator may stand in for a block" prescribes (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/document.rb:277`).
- `XmlNode#each` (`packages/nokogiri/lib/xml/node.ts`) returns `void`. Ruby's `attribute_nodes.each { ... }` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:763-767`) returns the `attribute_nodes` array.

## Acceptance criteria

- [ ] `HTML5::Document#createElement` takes its block through `rbBlockGivenP`, and its callers pass `block(...)`.
- [ ] `XmlNode#each` returns `this.attributeNodes`.
