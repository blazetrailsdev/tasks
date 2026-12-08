---
title: "nokogiri-gumbo-max-tree-depth-checks-open-elements"
status: in-progress
updated: 2026-12-08
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11252
claim: "2026-12-08T11:32:59Z"
assignee: "nokogiri-document-allocate-uninitialized-raises"
blocked-by: null
closed-reason: null
---

## Context

gumbo checks `max_tree_depth` in its parse loop, before lexing each token: when `_open_elements.length > max_tree_depth` it sets `GUMBO_STATUS_TREE_TOO_DEEP` and feeds an EOF token (`vendor/nokogiri/v1.19.7/gumbo-parser/src/parser.c:4820-4843`). `ext/nokogiri/gumbo.c` then raises `ArgumentError` "Document tree depth limit exceeded". trails' `performParse` (`packages/nokogiri/lib/gumbo.ts`) walks the finished parse5 tree and measures depth there instead. The attribute limit moved onto parse5's tokenizer in the `nokogiri-gumbo-max-attributes-counts-before-dedup` bundle PR, through the same `GumboParser` seam.

## Acceptance criteria

- [ ] The depth limit is checked against the parser's open-element stack before each token, as gumbo's loop does, through the `GumboParser` seam in `gumbo.ts`.
- [ ] `performParse` and its `@noRailsEquivalent CONVERGEABLE nokogiri-gumbo-max-tree-depth-checks-open-elements` receipt are deleted.
