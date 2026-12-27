---
title: "nokogiri-gumbo-integration-point-cdata-and-null-runs"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11945
claim: "2026-12-27T17:19:25Z"
assignee: "nokogiri-empty-attribute-value-has-no-text-child"
blocked-by: null
closed-reason: null
---

## Context

Two parse5 behaviours still differ from gumbo inside foreign content. Both were found by comparing `HTML5::Document.parse` with the nokogiri 1.19.4 gem on generated documents during trails#11917.

1. **CDATA at an integration point.** parse5's tokenizer reads `<![CDATA[` as a CDATA section only while `inForeignNode` is set (`parse5/dist/tokenizer/index.js:2030`), and `inForeignNode` is false at an HTML or MathML text integration point (`parser/index.js:216`). gumbo asks only whether the adjusted current node is in a foreign namespace (`vendor/nokogiri/v1.19.7/gumbo-parser/src/parser.c:4827-4830`, `tokenizer.c:2121-2126`). So `<svg><foreignObject><![CDATA[x]]>`, SVG `<title>` / `<desc>` and MathML `<mi>` give a comment in trails and a CDATA node in Nokogiri. The error list differs in the same way.
2. **A run of NULs.** parse5 replaces a whole NULL_CHARACTER token with one U+FFFD (`parser/index.js:3243`). gumbo has one token per character (`parser.c:4454-4458`), so `<svg>\u0000\u0000` holds two U+FFFD in Nokogiri and one in trails.

The hooks belong in `GumboParser` in `packages/nokogiri/lib/gumbo.ts`, beside `watchCdataSections` and `onNullCharacter`.

## Acceptance criteria

- [ ] `<svg><foreignObject><![CDATA[x]]>`, `<svg><title><![CDATA[x]]>` and `<math><mi><![CDATA[x]]>` hold a `#cdata-section` child, with no `cdata-in-html-content` error.
- [ ] `<svg>\u0000\u0000` holds two U+FFFD characters.
