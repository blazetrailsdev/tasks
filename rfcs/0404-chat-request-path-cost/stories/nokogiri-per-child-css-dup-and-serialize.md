---
title: "nokogiri-per-child-css-dup-and-serialize"
status: in-progress
updated: 2026-12-24
rfc: "0404-chat-request-path-cost"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11798
claim: "2026-12-24T13:14:43Z"
assignee: "nokogiri-per-child-css-dup-and-serialize"
blocked-by: null
closed-reason: null
---

## Context

`nokogiri-xpath-css-and-decorate-per-message` (trails#11769) made `css` and `xpath` on a message
fragment 1.5x to 1.8x faster and the selector cache key 5.4x. `PASS=cpu` of
`scripts/bench/chat/run.sh` (`VUS=2 ITERATIONS=80 WARMUP_ITERATIONS=30`, a shared developer machine)
read `nokogiri` 5.94% of busy CPU before and 5.44% after. The target was under 4%, and the operator
ruled on 2026-12-23 that this story carries it.

No function but `decorate` (0.32%) is above 0.22% of busy CPU. By caller, `nokogiri` self time is:

- 1.4% `css` from `Fragment#replace` (`packages/actiontext/lib/fragment.ts:45-52`) and 0.4% from
  `Fragment#findAll` (`:35-37`). `NodeSet#css` (`packages/nokogiri/lib/xml/node-set.ts`) makes an
  `XPathContext` and an `Evaluator` for each child of the fragment.
- 1.1% `dup` from `Fragment#update` (`packages/actiontext/lib/fragment.ts:39-43`): `_cloneNode`
  (`packages/nokogiri/lib/xml/node/parse5.ts`) and one wrapper per child.
- 0.7% `toHtml`: `serialize`, `writeTo` and `toFormat` (`packages/nokogiri/lib/xml/node.ts`), each
  child through its own `StringIO`.

`Document#decorate` (`packages/nokogiri/lib/xml/document.ts`) defines each method on each wrapper. A
plain store is about 2x faster than `Object.defineProperty`, but makes the method enumerable, so it
reads as an instance variable (`rbObjInstanceVariables`), which Ruby's `extend` does not do.

## Acceptance criteria

- `PASS=cpu` for `nokogiri` is quoted before and after from the bench rig, and it is under 4%, or
  the operator sets another target from the rig's figure.
- The per-child cost of `css`, `dup` and `toHtml` is measured with
  `scripts/bench/nokogiri-html5-fragment.mts`, and any fast path carries its `@perf` receipt.
- Behavior and names are unchanged.
