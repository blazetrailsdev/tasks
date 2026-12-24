---
title: "nokogiri-html4-document-title-accessors"
status: in-progress
updated: 2026-12-24
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-html4-document-and-fragment"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11806
claim: "2026-12-24T16:16:15Z"
assignee: "nokogiri-html4-document-title-accessors"
blocked-by: null
closed-reason: null
---

## Context

Split from `nokogiri-html4-document-and-fragment` for the LOC ceiling. `packages/nokogiri/lib/html4/document.ts`
has `serialize`, `fragment`, `xpathDoctype`, `parse`, `readIo` and `readMemory`. It lacks the title
accessors of `vendor/nokogiri/v1.19.7/lib/nokogiri/html4/document.rb:77-109`: `title` and `title=`.
`set_metadata_element`, `meta_encoding`, `meta_encoding=` and `meta_content_type` are on `main`.

A finished port, about 110 changed lines with its tests passing, is the tip commit of the local branch
`nokogiri-html4-document-title-accessors-wip` (in the shared trails clone, not pushed). It was split from the
PR of `nokogiri-port-test-sax-parser` for the LOC ceiling. Cherry-pick that one commit onto `main`, run the
pre-PR checks and open the PR. Its `title=` test stands in for `Node#<=>` with a local `compare` function,
which `nokogiri-xml-node-spaceship-over-xpath-cmp-nodes` replaces.

## Acceptance criteria

- `title` and `title=` are ported in `html4/document.ts`, method by method.
- The title tests of `vendor/nokogiri/v1.19.7/test/html4/test_document.rb` are ported under their
  Rails names.
