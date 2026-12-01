---
title: "loofah: port TextBehavior (text / to_text) so Helpers.strip_tags works"
status: closed
updated: 2026-12-01
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: [html-sanitizer]
deps: []
deps-rfc: []
est-loc: 150
priority: 3
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: 'FALSIFIED: duplicate of loofah-concerns-text-and-serialize (TextBehavior#text) — strip_tags returning "" is covered there'
---

## Context

`Loofah::Helpers.strip_tags` (`vendor/loofah/v2.25.3/lib/loofah/helpers.rb:11-13`, ported in `packages/html-sanitizer/lib/loofah/helpers.ts`) is `Loofah.html4_fragment(string_or_io).text`, where `text` is `Loofah::TextBehavior#text` (`vendor/loofah/v2.25.3/lib/loofah/concerns.rb:57-110`: `serialize_root.children.reject(&:comment?).map(&:inner_text).join("")`, then `encode_special_chars` unless `encode_special_chars: false`), plus `to_text` / `inner_text` / `to_str`. trails has no `TextBehavior`, so `.text` falls to `@blazetrails/nokogiri`'s `XmlNode#text`, which reads libxml content off the parse5-backed `HTML5::DocumentFragment` and answers `""`: `Helpers.stripTags("<div>Hello <b>there</b></div>")` is `""`, where Loofah answers `"Hello there"`.

## Acceptance criteria

- [ ] `Loofah::TextBehavior` (`text`, `inner_text`, `to_str`, `to_text`) is ported in `lib/loofah/concerns.ts` and reaches Loofah's HTML fragments and documents.
- [ ] `Helpers.stripTags` and `Helpers::ActionView::FullSanitizer#sanitize` answer Loofah's results; port `vendor/loofah/v2.25.3/test/integration/test_helpers.rb`.
