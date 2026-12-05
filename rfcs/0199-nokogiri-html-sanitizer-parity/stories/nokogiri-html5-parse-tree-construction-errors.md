---
title: "nokogiri: HTML5 parse records gumbo's tree-construction errors"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11168
claim: "2026-12-05T21:24:20Z"
assignee: "nokogiri-document-collect-namespaces"
blocked-by: null
closed-reason: null
---

## Context

`Gumbo.parse` (`packages/nokogiri/lib/gumbo.ts`) records parse5's `onParseError` reports as `doc.errors`. parse5 reports tokenizer errors and few tree-construction errors, where gumbo (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c`, `add_errors`) reports both. `test_parse_noscript_as_elements_in_head` (`vendor/nokogiri/v1.19.7/test/html5/test_api.rb:113-123`) expects 3 errors for `<head><noscript><img src=!></noscript></head>` with scripting off; parse5 reports 1.

## Acceptance criteria

- [ ] An HTML5 document parse records the tree-construction errors gumbo records (the in-head-noscript start/end tag errors at least).
- [ ] `parse noscript as elements in head` in `packages/nokogiri/test/html5/test-api.test.ts` runs.
