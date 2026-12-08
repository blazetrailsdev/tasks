---
title: "nokogiri-gumbo-tree-construction-error-coverage"
status: in-progress
updated: 2026-12-08
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11269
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

## Site audit

`GumboParser` now records at every `parser_add_parse_error` site parse5 exposes a hook for: its token handlers, `_startTagOutsideForeignContent` / `_endTagOutsideForeignContent`, `_insertFakeElement`, the open-element stack's pop methods, the active formatting list's scope lookup (adoption agency), and the `fosterParentingEnabled` setter (`handle_in_table`'s "anything else", `parser.c:3632`). NUL tokens (`parser.c:2861`, `:3640`, `:3985`, `:4454`) are recorded too, and a character error is recorded at each code point's source offset. Against ruby 3.3.11 / nokogiri 1.19.4 over 303 inputs in 7 contexts, 109 of 2121 probes differ, 4 of them document parses; on the first 260 inputs 1315 of 1820 differed before.

The sites still unmatched, each with the parse5 hook it needs, are listed in `nokogiri-gumbo-table-mode-and-reprocess-error-sites`:

- `handle_in_caption` `parser.c:3702-3781`, `handle_in_table_body` `:3799-3849`, `handle_in_row` `:3867-3918`, `handle_in_cell` `:3930-4002`: the not-in-table-scope arms. Hook: wrap `openElements.hasInTableScope` / `hasTableBodyContextInTableScope` per insertion mode.
- `handle_in_table_text` `:3664` for whitespace in a `table` fragment. Hook: `onWhitespaceCharacter` in `IN_TABLE_TEXT`.
- A second error after a mode change (`<template><tr></table>`). Hook: an `insertionMode` accessor.

`test/html5/test_tree_construction.rb` is not ported: it generates its tests from `test/html5lib-tests/tree-construction/*.dat`, a submodule the vendored tree leaves empty, so there are no ported error-count assertions to run. Vendoring it is an acceptance criterion of the follow-up story.
