---
title: "nokogiri-gumbo-table-mode-and-reprocess-error-sites"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

`GumboParser` (`packages/nokogiri/lib/gumbo.ts`) records gumbo's tree-construction errors at the points parse5 exposes: its token handlers, `_startTagOutsideForeignContent` / `_endTagOutsideForeignContent`, `_insertFakeElement`, the open-element stack's pop methods, the active formatting list's scope lookup, and the `fosterParentingEnabled` setter (trails PR for `nokogiri-gumbo-tree-construction-error-coverage`). A differential run against ruby 3.3.11 / nokogiri 1.19.4 over 260 inputs in 7 contexts (document, and fragments in `div`, `table`, `tr`, `select`, `svg`, `template`) left 105 of 1820 probes differing, 4 of them document parses. The `parser_add_parse_error` sites in `vendor/nokogiri/v1.19.7/gumbo-parser/src/parser.c` still unmatched, with the parse5 hook each needs:

- **`handle_in_caption`, `:3702`, `:3708`, `:3722`, `:3740`, `:3756`, `:3765`, `:3781`** — `</caption>` or a table-section start tag with no caption in table scope, and `</table>` in a caption. parse5's `startTagInCaption` / `endTagInCaption` are module-private and return without a call when `hasInTableScope` fails. Hook: wrap `openElements.hasInTableScope` while `insertionMode` is `IN_CAPTION`, and record when it answers false for the token's own tag. Seen as `<table><caption><table>` in a `tr` fragment: Ruby records `1:23: ERROR: Start tag 'caption' isn't allowed here.`, trails does not.
- **`handle_in_table_body`, `:3799`, `:3810`, `:3833`, `:3849`** and **`handle_in_row`, `:3867`, `:3884`, `:3898`, `:3918`** — a section or row tag whose section is not in table scope (the fragment case), and `</thead>` inside a row. Same hook: `hasInTableScope` / `hasTableBodyContextInTableScope` answering false in `IN_TABLE_BODY` / `IN_ROW`. Seen as `<caption>`, `<col>`, `<tbody>`, `<tr>` in a `tr` fragment (Ruby: `1:16: ERROR: Start tag 'tr' isn't allowed here. Currently open tags: html.`), and as `<table><tr></thead>` in a document.
- **`handle_in_cell`, `:3930`, `:3949`, `:3962`, `:3972`, `:3986`, `:4002`** — `</td>` with no cell in table scope and a table-section end tag not in scope. `popUntilTableCellPopped` is already wrapped; the not-in-scope arms need the `hasInTableScope` wrap in `IN_CELL`.
- **`handle_in_table`'s whitespace arm (`:3505-3520` into `handle_in_table_text`, `:3664`)** — in a `table` fragment gumbo reports each pending whitespace character it foster-parents; parse5 inserts whitespace without setting `fosterParentingEnabled`. Hook: `onWhitespaceCharacter` in `IN_TABLE_TEXT`, flushed by parse5's module-private `tokenInTableText`; needs `_insertCharacters` to see whether `hasNonWhitespacePendingCharacterToken` is set.
- **A second error for one token after a mode change** — `<template><tr></table>` and `<table><table>` in an `svg` fragment: gumbo reprocesses the token in the new mode and reports there too. parse5 reprocesses through module-private functions, so the hook is the `insertionMode` setter (it is a plain field; redefine it as an accessor as `fosterParentingEnabled` is).
- **Adoption agency past 8 formatting elements** — sixteen nested formatting elements then `</a>` differ in the tag stack at EOF; parse5's and gumbo's trees differ there, so this is a tree difference to settle first, not an error site.
- **Duplicate-attribute column** — `<div a=1 a=2>` reports column 25 where Ruby reports 26. It is a tokenizer position, tracked by `nokogiri-gumbo-caret-diagnostic-messages`.

`test/html5/test_tree_construction.rb` generates its tests from `test/html5lib-tests/tree-construction/*.dat`, a git submodule the vendored tree leaves empty (`vendor/nokogiri/v1.19.7/test/html5lib-tests/`), so its error-count assertions cannot be ported until those files are vendored.

## Acceptance criteria

- [ ] Each site above records gumbo's error, pinned by a test in `packages/nokogiri/test/html5/gumbo-errors.trails.test.ts` whose expected value is Ruby's output.
- [ ] No input that matches Ruby today stops matching (re-run a differential corpus before and after).
- [ ] `vendor/nokogiri/v1.19.7/test/html5lib-tests/tree-construction/*.dat` is vendored, or a story is filed for it, and `test_tree_construction.rb`'s error-count assertions are ported against it.
- [ ] Token positions follow gumbo's lexer start for every token, not only characters and EOF (trails#11269 review): a tag after a dropped `</>` reports the `</>` start (`<!DOCTYPE html></></td>`: Ruby 1:16, trails 1:19); "CDATA section outside foreign (SVG or MathML) content" reports the `<![CDATA[` start (`<![CDATA[z]]>`: Ruby 1:1, trails 1:9); and a control code point reconsumed after `<` is reported twice (`a<\u0001`: Ruby records "Input contains prohibited control code point U+0001" at 1:3 twice, trails once).
- [ ] An astral noncharacter is reported by its code point at its own column (`a\u{1FFFE}`: Ruby "1:2: ERROR: Input contains noncharacter U+1FFFE.", trails "1:3: ... U+DFFE", since parse5 reports the low surrogate; trails#11269 review).
- [ ] An input-stream error for the first code point of a CDATA section stays behind a pending NUL token (`<svg>\0<![CDATA[\x01]]>`: Ruby records the "Null bytes" tree error and then the control-character error, trails the reverse, because the lexer start lands on the `\x01` while the NUL token is still pending in `addTokenizerError`; trails#11269 review).
