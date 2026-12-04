---
title: "loofah-concerns-text-and-serialize"
status: done
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps:
  - loofah-text-behavior-text-accessor-and-newline-scrubber
deps-rfc: []
est-loc: 250
priority: 3
pr: trails#11072
claim: "2026-12-03T23:57:13Z"
assignee: "loofah-concerns-text-and-serialize"
blocked-by: null
closed-reason: null
---

## Context

`parity:api --package loofah` is 29/83. `vendor/loofah/v2.24.0/lib/loofah/concerns.rb` is 1/13: `TextBehavior` (`text`, `inner_text`, `to_str`, `to_text`), `DocumentDecorator#initialize`, `HtmlDocumentBehavior` (`serialize_root`, `parse`, `remove_comments_before_html_element`, `document_klass`), `HtmlFragmentBehavior` (`to_s`, `serialize`) and `ScrubBehavior#scrub!` are unported. Note `loofah-html5-document-fragment-scrub-behavior` (RFC 0123) touches `scrub!`/`to_text` on the HTML5 fragment; coordinate rather than duplicate. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] Each `concerns.rb` module method is ported in `packages/html-sanitizer/lib/loofah/concerns.ts`.
- [ ] `Loofah::HTML5::Document` / `DocumentFragment` (`html5/document.rb`, `html5/document_fragment.rb`, 0/14 today) include them so those files reach 100%.
