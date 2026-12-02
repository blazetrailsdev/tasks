---
title: "Loofah::TextBehavior#text(options) overrides Nokogiri's text, a getter in trails (TS2423)"
status: closed
updated: 2026-12-02
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: duplicate of loofah-text-behavior-text-accessor-and-newline-scrubber, which already owns the text(options)-vs-getter conflict and is already a dep of loofah-concerns-text-and-serialize"
---

## Context

`Loofah::TextBehavior#text(options = {})` (`vendor/loofah/v2.25.3/lib/loofah/concerns.rb:73-107`,
aliased `inner_text` / `to_str`, with `to_text` at `:109-123`) overrides `Nokogiri::XML::Node#text`
and takes an `encode_special_chars:` option. trails ports Nokogiri's `text` as a getter
(`packages/nokogiri/lib/xml/node.ts`, `get text`; CLAUDE.md § "Generated attribute readers are
properties" is the zero-arg-reader rule). TypeScript rejects a method that overrides an accessor
(TS2423), and no ratified section covers a Ruby override that adds a parameter to a reader ported
as a getter. Found in trails#11006, which shipped `Loofah::HTML5::Document` /
`DocumentFragment` without `TextBehavior` for this reason.

This blocks `loofah-concerns-text-and-serialize`, which owns `TextBehavior` and the `#text`,
`#to_text` and `html5 document` cases of `vendor/loofah/v2.25.3/test/integration/test_html.rb`
(`:23-87`, `:102-150`).

## Acceptance criteria

- An operator ruling, recorded in CLAUDE.md or packages/html-sanitizer/CLAUDE.md, on the shape:
  for example `Nokogiri::XML::Node#text` becomes a method `text()` on both node chains so Loofah's
  `text(options = {})` overrides it as Ruby does, with every `node.text` read in the repo updated.
- `Loofah::TextBehavior#text` keeps the Rails name and its `options` parameter under that shape.
- `loofah-concerns-text-and-serialize` is unblocked and names the ruled shape.
