---
title: "nokogiri-html5-document-new-uri-external-id"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 7
pr: trails#11082
claim: "2026-12-04T03:46:26Z"
assignee: "nokogiri-html4-document"
blocked-by: null
closed-reason: null
---

## Context

`HTML5::Document.new(uri = nil, external_id = nil)` (C `HTML4::Document.new`, `vendor/nokogiri/v1.19.7/ext/nokogiri/html4_document.c`) takes a DTD uri and external id. trails' `HTML5::Document` constructor (`packages/nokogiri/lib/html5/document.ts`) takes a parse5 document node. Blocks `passes arguments to #initialize` (`test/html5/test_api.rb:385`).

## Acceptance criteria

- [ ] `new Document(uri, externalId)` mirrors the gem's arguments; the parse5 node no longer rides in the constructor's first slot.
- [ ] The skipped test runs.
