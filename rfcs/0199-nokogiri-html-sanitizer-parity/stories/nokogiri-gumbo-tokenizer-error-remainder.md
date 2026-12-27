---
title: "nokogiri-gumbo-tokenizer-error-remainder"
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

A differential run of 60,000 random inputs against Nokogiri 1.19.4 leaves about 0.1% whose HTML5 errors differ. `packages/nokogiri/lib/gumbo.ts` (`GumboParser#addTokenizerError`, `watchCharacterTokens`, `handleTokenizerError`) is the trails side. The remaining classes, with Ruby's answer first:

- `<b a=&foo;` records "Unknown named character reference '&foo'" inside an attribute value (`vendor/nokogiri/v1.19.7/gumbo-parser/src/tokenizer.c`, `handle_ambiguous_ampersand_state`). parse5 skips that state in an attribute, so trails records nothing.
- `&NotEqualTilde;` followed by U+FFFE: a reference that decodes to two code points reads the next code point before its first character is handled, so the noncharacter error comes before "Expected a doctype token". trails puts it after.
- `<!-->` after a line break or a character reference: Ruby quotes `'>'`, trails quotes `'->'`.
- `<svg><title><![CDATA[x` in a fragment whose context is `svg`: Ruby reads a CDATA section and reports "End of input in CDATA section". trails reports "CDATA section outside foreign (SVG or MathML) content".
- `<script>` then `<!` at the end of the input: Ruby reports the end of file one column later. `<script>…<!` followed by U+FFFE records the noncharacter twice in Ruby and once in trails.

## Acceptance criteria

- [ ] Each input above gives Ruby's errors in Ruby's order, pinned in `packages/nokogiri/test/html5/gumbo-errors.trails.test.ts`.
- [ ] No input that matches Ruby today stops matching.
