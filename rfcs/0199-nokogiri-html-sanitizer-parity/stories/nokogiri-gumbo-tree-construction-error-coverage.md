---
title: "nokogiri-gumbo-tree-construction-error-coverage"
status: claimed
updated: 2026-12-08
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-08T18:44:52Z"
assignee: "nokogiri-gumbo-tree-construction-error-coverage"
blocked-by: null
closed-reason: null
---

## Context

`Gumbo.parse` / `Gumbo.fragment` (`packages/nokogiri/lib/gumbo.ts`) record gumbo's tree-construction errors through the `GumboParser` seam. That seam covers parse5's own `_err` reports plus end tags parse5 ignores silently. gumbo reports many more (`vendor/nokogiri/v1.19.7/gumbo-parser/src/parser.c`, every `parser_add_parse_error`). For example, `Nokogiri::HTML5("<!DOCTYPE html><div>").errors` is `["1:21: ERROR: Premature end of file. Currently open tags: html, body, div. ..."]` on ruby 3.3.11 / nokogiri 1.19.7, and trails records none. Other gaps include misnested formatting elements (adoption agency) and start tags parse5 accepts without an error.

## Acceptance criteria

- [ ] EOF with open elements in body records gumbo's "Premature end of file." error, with its tag stack.
- [ ] Each remaining `parser_add_parse_error` site in `parser.c` is either matched by a recorded error or listed in this story with the parse5 hook it needs.
- [ ] A misplaced DOCTYPE records gumbo's "This is not a legal doctype": `<p>public "x</p><!DOCTYPE html PUBLIC 'a>` gives `1:17: ERROR: This is not a legal doctype` in Ruby, and trails records nothing for it.
- [ ] `test/html5/test_tree_construction.rb`'s error-count assertions run where ported.
