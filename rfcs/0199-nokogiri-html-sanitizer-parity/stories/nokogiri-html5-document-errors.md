---
title: "nokogiri-html5-document-errors"
status: draft
updated: 2026-11-30
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri::Gumbo.parse` seats `doc.errors` (a `SyntaxError` per parse error, `file` = the url) up to `max_errors` (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c`, `lib/nokogiri/html5/document.rb:160`). trails' `HTML5::Document.doParse` (`packages/nokogiri/lib/html5/document.ts`) ignores `maxErrors` and the document has no `errors`. Blocks `test_url` and five `test_parse_noscript_*` tests in `packages/nokogiri/test/html5/test-api.test.ts` (`vendor/nokogiri/v1.19.7/test/html5/test_api.rb:24,113-170`).

## Acceptance criteria

- [ ] `HTML5::Document#errors` is populated from parse5's `onParseError` up to `maxErrors`, each with `file` set to the url.
- [ ] The `BLOCKED: nokogiri-html5-document-errors` tests in `test/html5/test-api.test.ts` run.
