---
title: "gumbo keeps the carriage return after a bare ampersand in an attribute"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11961
claim: "2026-12-27T21:19:14Z"
assignee: "nokogiri-gumbo-crlf-after-ampersand-in-attribute"
blocked-by: null
closed-reason: null
---

## Context

gumbo keeps the `\r` of a `\r\n` that follows a bare `&` in an unquoted
attribute value. trails drops it. nokogiri 1.19.4 against trails, on
`<b a=&\r\nx>` (`\r\n` is a real line break):

| input            | Ruby `a`   | trails `a` |
| ---------------- | ---------- | ---------- |
| `<b a=&\r\nx>`   | `"&\r"`    | `"&"`      |
| `<b a="&\r\nx">` | `"&\r\nx"` | `"&\nx"`   |
| `<b a=&\rx>`     | `"&"`      | `"&"`      |

`handle_character_reference_state`
(`vendor/nokogiri/v1.19.7/gumbo-parser/src/tokenizer.c:3042`) consumes the `&`,
reads the next character, then reconsumes it and calls
`flush_code_points_consumed_as_character_reference`, which copies source bytes,
not the characters `read_char` normalized. trails leaves the reference to
parse5, whose preprocessor drops the `\r` first. The hooks are in
`watchCharacterTokens` in `packages/nokogiri/lib/gumbo.ts`.

A text node is not affected: `&\r\n` gives `"&\n"` on both sides.

## Acceptance criteria

- [ ] The three inputs above give Ruby's attribute values, with `maxErrors` 0
      and 10, pinned in `packages/nokogiri/test/html5/`.
- [ ] A character reference followed by `\r\n` in a double-quoted, single-quoted
      and unquoted value matches Ruby, named (`&amp`, `&foo`) and numeric.
