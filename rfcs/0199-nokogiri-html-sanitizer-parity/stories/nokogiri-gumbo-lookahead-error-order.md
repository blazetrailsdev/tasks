---
title: "nokogiri-gumbo-lookahead-error-order"
status: in-progress
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11907
claim: "2026-12-26T22:58:34Z"
assignee: "nokogiri-document-finalizer-frees-pinned-nodes"
blocked-by: null
closed-reason: null
---

## Context

`GumboParser` (`packages/nokogiri/lib/gumbo.ts`, `addTokenizerError`, `watchCharacterTokens`) orders parse5's tokenizer errors against gumbo's tree errors. Gumbo reads one code point ahead: `utf8iterator_next` calls `read_char` (`vendor/nokogiri/v1.19.7/gumbo-parser/src/utf8.c`), which records an input-stream error for the NEXT code point before the token that ends at the current one is handled. trails does this for a character before a character, but not where a tag, doctype, CDATA opener or character reference comes first. A random corpus of 1880 inputs against ruby 3.3.11 / nokogiri 1.19.4 leaves 163 differing, nearly all from these causes:

- `<td>\u0001` in a document: Ruby records `1:5 Input contains prohibited control code point U+0001.` before the errors for `<td>`; trails records it after. The same for `</p>\uFFFE`, `<style>\uFFFE`, `<!DOCTYPE html>\uFFFE` and `<![CDATA[\uFFFE` outside foreign content.
- `&#1;\u0001`: Ruby records the input-stream error before the character reference's own error.
- `&\u0001`: Ruby records the input-stream error twice, because it rereads the code point after the failed reference; trails records it once.
- A space then `&#1;` in a document: Ruby puts "Expected a doctype token" at `1:2`, the reference's start; trails puts it at `1:5`.
- `&#1;\r\n`: Ruby quotes the reference as `'&#1;\r'`.
- `<\r\n`: Ruby names `U+000A` in "Invalid first code point of tag name"; trails names `U+000D`.

## Acceptance criteria

- [ ] Each input above gives Ruby's errors in Ruby's order, pinned in `packages/nokogiri/test/html5/gumbo-errors.trails.test.ts`.
- [ ] No input that matches Ruby today stops matching (run a differential corpus before and after).
