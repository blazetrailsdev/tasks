---
title: "nokogiri-cpu-share-target-on-the-bench-rig"
status: in-progress
updated: 2026-12-24
rfc: "0404-chat-request-path-cost"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11817
claim: "2026-12-24T19:14:32Z"
assignee: "nokogiri-cpu-share-target-on-the-bench-rig"
blocked-by: null
closed-reason: null
---

## Context

`nokogiri-per-child-css-dup-and-serialize` (trails#11798) asked for `nokogiri` under 4% of busy CPU
in `PASS=cpu` of `scripts/bench/chat/run.sh`, or another target set by the operator from the bench
rig's figure. Neither happened. trails#11798 made `css` with chat's `SanitizeTags` selector 2.2x
faster (`packages/nokogiri/lib/xml/xpath/evaluator.ts`, `call` and `Parser#logical`), but the
profile read 5.75% before and 5.45% after, which is within noise. Both runs were on a loaded
shared developer machine (`VUS=2 ITERATIONS=80 WARMUP_ITERATIONS=30`), not the bench rig.

No `nokogiri` function is above about 0.3%. By caller, after: `css` from `Fragment#replace` 1.37%
and `Fragment#findAll` 0.44%, `dup` from `Fragment#update` 1.19%, `toHtml` 0.67%
(`packages/actiontext/lib/fragment.ts`).

Tried in trails#11798 and dropped, so do not repeat without new evidence: a shared-prototype
`Document#decorate` (breaks `extend` order and leaks decorators from a clone), and rewrites of
`_cloneNode`, `_outputNode` and `namespaceScopes` (noise).

## Acceptance criteria

- `PASS=cpu` for `nokogiri` is read on the bench rig at the README's default `ITERATIONS` and
  `WARMUP_ITERATIONS`, two rounds or more, and quoted here.
- It is under 4%, or the operator records another target from that figure.
- If a further reduction is ruled worth it, each change is measured alone before it is kept.

## Result

Bench rig (one c7i.4xlarge boot), 2026-12-24, three paired `PASS=cpu` rounds at the README's default
`ITERATIONS` and `WARMUP_ITERATIONS`. `nokogiri` share of busy CPU: main 3.83%, 3.83%, 3.72%;
trails#11817 3.83%, 3.81%, 3.76%. Both are under 4%. trails#11817 does not change the share.
