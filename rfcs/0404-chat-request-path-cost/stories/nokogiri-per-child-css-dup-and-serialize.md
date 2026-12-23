---
title: "nokogiri-per-child-css-dup-and-serialize"
status: draft
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`nokogiri-xpath-css-and-decorate-per-message` made `css` and `xpath` on a message fragment 1.7x to
1.9x faster, chat's `SanitizeTags` selector 3x, a decorated `dup` 1.6x and the selector cache key
5.9x. `PASS=cpu` of `scripts/bench/chat/run.sh` (`VUS=2 ITERATIONS=80 WARMUP_ITERATIONS=30`, a shared
developer machine) read `nokogiri` 5.94% of busy CPU before and 5.21% and 5.38% after. The target
was under 4%.

No function is above 0.21% of busy CPU now, so per-call fast paths have little left to give. By
caller, `nokogiri` self time is:

- 1.4% `css` from `Fragment#replace` (`packages/actiontext/lib/fragment.ts:45-52`) and 0.4% from
  `Fragment#findAll` (`:35-37`). `NodeSet#css` (`packages/nokogiri/lib/xml/node-set.ts`) makes an
  `XPathContext` and an `Evaluator` for each child of the fragment.
- 1.1% `dup` from `Fragment#update` (`packages/actiontext/lib/fragment.ts:39-43`): `_cloneNode`
  (`packages/nokogiri/lib/xml/node/parse5.ts`) and one wrapper per child.
- 0.7% `toHtml`: `serialize`, `writeTo` and `toFormat` (`packages/nokogiri/lib/xml/node.ts`), each
  child through its own `StringIO`.

`Document#decorate` (`packages/nokogiri/lib/xml/document.ts`) is 0.20%: the store of a method on
each wrapper costs about 200 ns whichever way it is written.

## Acceptance criteria

- `PASS=cpu` for `nokogiri` is quoted before and after from the bench rig, and it is under 4%, or
  the operator sets another target from the rig's figure.
- The per-child cost of `css`, `dup` and `toHtml` is measured with
  `scripts/bench/nokogiri-html5-fragment.mts`, and any fast path carries its `@perf` receipt.
- Behavior and names are unchanged.
