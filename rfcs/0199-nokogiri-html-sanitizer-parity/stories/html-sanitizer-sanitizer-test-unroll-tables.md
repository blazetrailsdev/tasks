---
title: "html-sanitizer: sanitizer_test.rb tests resolve by their Ruby names"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11158
claim: "2026-12-05T14:39:18Z"
assignee: "html-sanitizer-rails-api-allowed-uri-tests"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package rails-html-sanitizer --missing` reports 70 of `sanitizer_test.rb`'s tests missing. All 70 are ported in `packages/html-sanitizer/test/sanitizer.test.ts`, but as table-driven loops whose titles test-compare cannot expand:

- the `default safelist should allow ${tagName}` template-literal title over `"strong em …".split(" ")` (`:654`). Ruby's loop is `define_method` over a literal list (`vendor/rails-html-sanitizer/v1.7.2/test/sanitizer_test.rb:707`), so here an iterated array literal (the shape the extractor expands) is the right port. 42 tests.
- Ruby has 28 literal `def test_…` methods that the TS collapsed into tables:
  - the four `test_uri_escaping_of_*` (`:726-790`), a loop at TS `:673`;
  - the two `test_mediatype_other_disallowed` (`:852`, `:864`), at TS `:703`;
  - the eleven `test_use_*href*` (`:914-990`), the `svgUseCases` table at TS `:795`;
  - `test_style_with_css_payload` and the thirteen `test_combination_of_*` / `test_math_with_disallowed_mtext_and_img_payload` (`:992-1165`), the `payloadCases` table at TS `:913`.

  One Ruby test is one TS test with its literal name (trails CLAUDE.md, test-name parity), so these unroll.

## Acceptance criteria

- [ ] The 28 literal Ruby tests are literal `test("…")` calls in Ruby order, with their Ruby bodies.
- [ ] The default-safelist loop iterates an array literal and its 42 titles resolve.
- [ ] `pnpm parity:test --package rails-html-sanitizer` reports `sanitizer_test.rb` with 0 missing.
