---
title: "html5-document-fragment-reencodes-binary-input"
status: in-progress
updated: 2026-12-03
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 6
pr: trails#11058
claim: "2026-12-03T17:11:43Z"
assignee: "loofah-text-behavior-text-accessor-and-newline-scrubber"
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri::HTML5::DocumentFragment#initialize`
(`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/document_fragment.rb:160`) runs
`Nokogiri::HTML5.read_and_encode(input, nil)` (`html5.rb:301-321`), whose `reencode` (`:339`) turns
an ASCII-8BIT String into UTF-8 text before parsing. In trails,
`Loofah.HTML5.DocumentFragment.parse(new TextEncoder().encode("<p>hi</p>"))`
(`packages/html-sanitizer/lib/loofah/concerns.ts`, `HtmlFragmentBehavior.ClassMethods.parse`, from
`vendor/loofah/v2.25.3/lib/loofah/concerns.rb:170-178`) sets `doc.encoding = "ASCII-8BIT"` and then
throws `TypeError: this.html.charCodeAt is not a function` inside `new this(doc, tags)`:
`HTML5.readAndEncode` (`packages/nokogiri/lib/html5.ts`) does not decode a `Uint8Array` input on the
fragment path. Found in review of trails#11006.

## Acceptance criteria

- `HTML5.readAndEncode` reencodes a `Uint8Array` input as `html5.rb:301-339` does, so
  `Nokogiri::HTML5::DocumentFragment.new(doc, bytes)` parses it.
- A trails test parses a `Uint8Array` through `Loofah.HTML5.DocumentFragment.parse` and asserts the
  serialized fragment and `document.encoding`.
