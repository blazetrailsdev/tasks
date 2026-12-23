---
title: "nokogiri-xpath-css-and-decorate-per-message"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: null
packages: ["nokogiri"]
deps: ["html5-fragment-parse-and-dup-per-message"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11769
claim: "2026-12-23T16:41:54Z"
assignee: "nokogiri-xpath-css-and-decorate-per-message"
blocked-by: null
closed-reason: null
---

## Context

`html5-fragment-parse-and-dup-per-message` made `HTML5.fragment` 2.4x and
`HTML5::DocumentFragment#dup` 1.4x faster, but did not take `nokogiri` under its 4% target. A paired
`PASS=cpu` run of `scripts/bench/chat/run.sh` (5 VUs, a shared developer machine, about 60 requests
a side) read `nokogiri` 7.92% before and 6.68% after, and `parse5` 2.32% and 1.44%. Parses and dups
per rendered message already match Campfire (5 and 5; 1 and 4 for the plain text).

What is left is flat. Self time after, as a share of busy CPU:

- `Document#decorate` (`packages/nokogiri/lib/xml/document.ts`) 0.34%: Loofah decorates every
  document (`packages/html-sanitizer/lib/loofah/html5/document.ts:21-22`), so each wrapped node gets
  its methods by `Object.defineProperty`.
- `SelectorCache.key` (`packages/nokogiri/lib/css/selector-cache.ts`) 0.28%: a `JSON.stringify` of
  the visitor's config on every `css` call, hit or miss.
- the XPath evaluator (`call`, `subtreeIndex`, `path`, `evaluate`, `XPathContext`) about 0.8%.
- `serialize`, `writeTo`, `toFormat` about 0.5%.

## Acceptance criteria

- `PASS=cpu` on the bench rig is quoted for `nokogiri` before and after, and it is under 4%.
- `decorate` and `SelectorCache.key` are measured with `scripts/bench/nokogiri-html5-fragment.mts`
  or a new case in it, and any fast path carries its `@perf` receipt.
- Behavior and names are unchanged.
