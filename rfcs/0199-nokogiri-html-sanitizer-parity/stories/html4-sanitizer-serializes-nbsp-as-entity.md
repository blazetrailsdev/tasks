---
title: "html4-sanitizer-serializes-nbsp-as-entity"
status: blocked
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps:
  - html-sanitizer-parser-concerns
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-05T04:36:44Z"
assignee: "html4-sanitizer-serializes-nbsp-as-entity"
blocked-by: "Waits on html-sanitizer-parser-concerns: trails has no Nokogiri HTML4 fragment, so the HTML4 sanitizers parse and serialize through HTML5; libxml2's literal-nbsp HTML4 serialization needs that fragment. Operator chose to block rather than add an invented serialize arm (2026-12-04)."
closed-reason: null
---

## Context

`Rails::HTML4::SafeListSanitizer#sanitize` serializes U+00A0 as the literal
character (libxml2's HTML4 serializer); `Rails::HTML5` serializes it as
`&nbsp;`. Checked with ruby 3.3.11 against
`vendor/rails-html-sanitizer`: `"<p>http://x.org/a text</p>"` sanitizes to
`"<p>http://x.org/a text</p>"` under HTML4 and `"<p>http://x.org/a&nbsp;text</p>"`
under HTML5.

ActionView's default `sanitizer_vendor` is `Rails::HTML4::Sanitizer`
(`vendor/rails/v8.0.5.2/actionview/lib/action_view/helpers/sanitize_helper.rb:13`,
`packages/actionview/lib/helpers/sanitize-helper.ts:137`), but trails' HTML4
sanitizer serializes through nokogiri's HTML5 serializer
(`packages/nokogiri/lib/html5/node.ts`, `_outputEscapedString`), so it emits
`&nbsp;`.

Surfaced porting `test_auto_link`
(`vendor/rails_autolink/v1.1.8/test/test_rails_autolink.rb:292-294`, `link12`):
`auto_link` sanitizes first, and `AUTO_LINK_RE` stops at ` ` but runs
straight through `&nbsp;`, so the link swallows the following text. That
assertion is left out of `packages/autolink/test/test-trails-autolink.test.ts`
(48 of Rails' 49 in "auto link").

## Acceptance criteria

- The HTML4 sanitizers' serialization writes U+00A0 as the character, as
  libxml2's HTML4 serializer does; the HTML5 sanitizers keep `&nbsp;`.
- The `link12` assertion is added to "auto link" in
  `packages/autolink/test/test-trails-autolink.test.ts` and passes.
