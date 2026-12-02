---
title: "html-sanitizer: foreign-content <style> scrubbing matches libgumbo (incl. hackerone 2519941 XSS)"
status: in-progress
updated: 2026-12-02
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: [html-sanitizer, nokogiri]
deps: []
deps-rfc: []
est-loc: 200
priority: 1
pr: trails#10996
claim: "2026-12-02T00:56:41Z"
assignee: "html-sanitizer-foreign-content-style-scrubbing"
blocked-by: null
closed-reason: null
---

## Context

Porting `SafeListSanitizerTest` (`vendor/rails-html-sanitizer/v1.7.2/test/sanitizer_test.rb:1030-1162`, `:1344-1371`) into `packages/html-sanitizer/test/sanitizer.test.ts` surfaced five cases where trails' HTML5 fragment parse + PermitScrubber answer neither the libxml2 nor the libgumbo result, for both HTML4 and HTML5 modules:

- `combination of svg and style with script payload` → trails `<svg><style>alert(1)</style></svg>`, gumbo `<svg><style></style></svg>`
- `combination of style and disallowed svg with script payload` / `... math ...` → trails keeps `<style><style class="&lt;/style&gt;...`, gumbo `""`
- `math with disallowed mtext and img payload` → trails `<math><style><img src=: onerror=alert(1)>...`, gumbo `<math></math>`
- `should not be vulnerable to ns confusion 2519941` (HTML5 only): the result re-parses with an `//img/@onerror` attribute — a real XSS (hackerone 2519941).

All are foreign-content (`svg` / `math`) `<style>` handling: in gumbo a `<style>` inside foreign content is an ordinary element whose children are elements, and Loofah's `HTML5::Scrub` / PermitScrubber prune them; the parse5-backed `@blazetrails/nokogiri` HTML5 fragment does not reproduce that tree, or the scrubber does not treat it the same way.

## Acceptance criteria

- [ ] The five tests above, marked `// BLOCKED: html-sanitizer-foreign-content-style-scrubbing` in `test/sanitizer.test.ts`, run and pass.
- [ ] The divergence is fixed where it lives (nokogiri HTML5 fragment tree for foreign content, or Loofah scrub of foreign `<style>`), citing the gumbo/loofah source.
