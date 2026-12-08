---
title: "nokogiri-gumbo-parse-error-site-audit"
status: closed
updated: 2026-12-08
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
closed-reason: "FALSIFIED: duplicate of nokogiri-gumbo-tree-construction-error-coverage, which stays open for AC2/AC4"
---

## Context

`nokogiri-gumbo-tree-construction-error-coverage` (trails PR for that bundle) added two tree-construction errors to `GumboParser` in `packages/nokogiri/lib/gumbo.ts`: the in-body EOF "Premature end of file." (`onEof`, mirroring `vendor/nokogiri/v1.19.7/gumbo-parser/src/parser.c:2959-2967` with `stack_contains_nonclosable_element`, `:1785-1800`) and the misplaced DOCTYPE "This is not a legal doctype" (`onDoctype`). The seam already covers parse5's own `_err` reports and end tags parse5 ignores silently (`onEndTag`).

`parser.c` has 115 `parser_add_parse_error` sites. Per handler: `handle_in_body` 31, `handle_in_select` 8, `handle_in_table` 7, `handle_in_caption` 5, `handle_in_table_body` / `in_row` / `in_head` / `in_frameset` / `in_foreign_content` / `in_column_group` / `in_cell` 4 each, `in_head_noscript` / `after_head` / `after_body` 3 each, `in_template` / `in_table_text` / `in_select_in_table` / `before_html` / `before_head` / `after_frameset` 2 each, `text` / `initial` / `after_after_frameset` / `after_after_body` 1 each, and 10 in shared helpers (adoption agency, `close_table`, etc.). Neither the sites nor the parse5 hook each one needs have been audited.

`vendor/nokogiri/v1.19.7/test/html5/test_tree_construction.rb` reads html5lib-tests, which are not vendored, so its error-count assertions cannot run yet.

## Acceptance criteria

- [ ] Each `parser_add_parse_error` site in `parser.c` is either matched by a recorded error in `GumboParser`, checked against ruby 3.3.11 / nokogiri 1.19.7 output, or listed in this story with the parse5 hook it needs.
- [ ] html5lib-tests is vendored and `test_tree_construction.rb`'s error-count assertions are ported, or a blocking story names what is missing.
