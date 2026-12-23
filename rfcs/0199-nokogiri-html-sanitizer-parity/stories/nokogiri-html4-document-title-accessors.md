---
title: "nokogiri-html4-document-title-accessors"
status: ready
updated: 2026-12-23
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-html4-document-and-fragment"]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Split from `nokogiri-html4-document-and-fragment` for the LOC ceiling. `packages/nokogiri/lib/html4/document.ts`
has `serialize`, `fragment`, `xpathDoctype`, `parse`, `readIo` and `readMemory`. It lacks the title
accessors of `vendor/nokogiri/v1.19.7/lib/nokogiri/html4/document.rb`: `title`, `title=` and the
private `set_metadata_element`, which `meta_encoding=` also calls. `meta_encoding`, `meta_encoding=`
and `meta_content_type` belong to `nokogiri-html4-document`. A working body of all six is on the
local branch `nokogiri-html4-document-and-fragment-wip`.

## Acceptance criteria

- `title`, `title=` and `setMetadataElement` are ported in `html4/document.ts`, method by method.
- The title tests of `vendor/nokogiri/v1.19.7/test/html4/test_document.rb` are ported under their
  Rails names.
