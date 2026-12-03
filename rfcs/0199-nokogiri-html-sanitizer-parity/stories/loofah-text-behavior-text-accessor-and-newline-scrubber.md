---
title: "Loofah TextBehavior#text(options) vs nokogiri text getter; port NewlineBlockElements"
status: in-progress
updated: 2026-12-03
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 2
pr: trails#11058
claim: "2026-12-03T17:11:43Z"
assignee: "loofah-text-behavior-text-accessor-and-newline-scrubber"
blocked-by: null
closed-reason: null
---

## Context

`Loofah::TextBehavior#text(options = {})` (`vendor/loofah/v2.25.3/lib/loofah/concerns.rb`, TextBehavior) takes an options hash (`encode_special_chars: false`), and `to_text` calls `dup.scrub!(:newline_block_elements).text(options)`. trails' nokogiri HTML5 `Node` exposes `text` as a getter (`packages/nokogiri/lib/html5/node.ts:117`), so a Loofah `DocumentFragment` subclass cannot override it with `text(options)`: TS rejects a method overriding an accessor. The `NewlineBlockElements` scrubber (`vendor/loofah/v2.25.3/lib/loofah/scrubbers.rb:311-327`) and the `:newline_block_elements` MAP entry are also unported (`packages/html-sanitizer/lib/loofah/scrubbers.ts` has only `Strip`). Found while sizing `loofah-concerns-text-and-serialize` in trails#10908. `nokogiri-libxml2-wasm-encode-special-chars` covers `encode_special_chars`.

## Acceptance criteria

- [ ] The conflict between nokogiri `Node#text` (a zero-arg reader, now a getter) and Loofah's `text(options)` override is resolved toward Rails: `fragment.text({ encodeSpecialChars: false })` is callable on a Loofah fragment, so `TextBehavior#text` / `inner_text` / `to_str` can be ported at their Rails names.
- [ ] `Loofah::Scrubbers::NewlineBlockElements` is ported at `scrubbers.rb:311-327` and registered in `Scrubbers.MAP` as `newline_block_elements`.
