---
title: "nokogiri: test_xpath_visitor.rb remaining examples and describe placement"
status: in-progress
updated: 2026-12-06
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11190
claim: "2026-12-06T15:24:18Z"
assignee: "nokogiri-html5-node-prepended-onto-xml-node"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package nokogiri --missing` reports `css/test_xpath_visitor.rb` at 83/90, with 7 missing and 4 in the wrong describe (`vendor/nokogiri/v1.19.7/test/css/test_xpath_visitor.rb`):

- Missing: the `exposes its configuration` examples under `describe "builtins:always"` (`:737`) and `"builtins:optimal"` (`:828`), the `builtins:optimal` copies of `. class`, `~=` and `~= (extended-syntax)`, and the `doctype:html5` > `builtins:never` (or `:optimal`) copies of `matches on the element's local-name, ignoring namespaces` and `matches an escaped local-name`. `packages/nokogiri/test/css/test-xpath-visitor.test.ts` ports each once, under the first describe only.
- Wrong describe: Ruby nests `describe "namespaces"` (`:186`) inside `describe "selectors"`. The TS file has it at the top level (`:92`), so its four tests (`default namespace is applied to elements but not attributes` and the rest) read as misplaced.

Also from the same run: `attributes` sits in `packages/nokogiri/test/xml/test-dtd.test.ts` but belongs in `xml/test-document.test.ts` (the comparer lists it as misplaced).

## Acceptance criteria

- [ ] Every example of `test_xpath_visitor.rb` is ported under its Ruby describe path, and the `namespaces` block moves under `selectors`.
- [ ] `attributes` moves to `xml/test-document.test.ts` under its Ruby describe.
- [ ] `pnpm parity:test --package nokogiri` reports `css/test_xpath_visitor.rb` at 90/90 and 0 misplaced.
