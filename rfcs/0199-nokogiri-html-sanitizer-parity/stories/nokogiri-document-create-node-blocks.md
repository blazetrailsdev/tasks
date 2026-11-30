---
title: "nokogiri-document-create-node-blocks"
status: done
updated: 2026-11-30
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: trails#10924
claim: "2026-11-29T23:43:38Z"
assignee: "nokogiri-document-create-node-blocks"
blocked-by: null
closed-reason: null
---

## Context

`Document#create_element` / `create_text_node` / `create_cdata` / `create_comment` take `&block` and hand it to `Element.new` / `Text.new` / `CDATA.new` / `Comment.new`, which yield the new node (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/document.rb:277-314`; `ext/nokogiri/xml_text.c:44`). trails' `createElement` etc. (`packages/nokogiri/lib/xml/document.ts`) take no block, so `test_create_text_node_with_block`, `test_create_element_with_block`, `test_create_cdata_with_block` and `test_create_comment_with_block` (`test/xml/test_document.rb:161,176,241,254`) are unported.

## Acceptance criteria

- [ ] The four `create*` methods take Rails' trailing block and yield the node.
- [ ] The four `*_with_block` tests are ported with Rails' names.
