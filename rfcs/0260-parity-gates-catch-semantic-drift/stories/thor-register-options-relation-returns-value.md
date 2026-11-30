---
title: "Thor register_options_relation_for and its exclusive/at_least_one callers return Rails' value"
status: done
updated: 2026-11-30
rfc: "0260-parity-gates-catch-semantic-drift"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#10923
claim: "2026-11-29T23:43:37Z"
assignee: "returns-block-detects-nested-final-yield"
blocked-by: null
closed-reason: null
---

## Context

`Thor.method_exclusive` / `method_at_least_one` (`vendor/thor/v1.3.2/lib/thor.rb:203-206,246-249`) answer `register_options_relation_for`'s value. The port (`packages/thor/lib/thor.ts:244-251`) and `registerOptionsRelationFor` (`packages/thor/lib/base.ts:188`) return `void`, and the same holds for `class_exclusive` / `class_at_least_one` in `base.rb`. These are open returns-block gate rows.

## Acceptance criteria

- [ ] `registerOptionsRelationFor` returns what `register_options_relation_for` returns in `base.rb`.
- [ ] `methodExclusive`, `methodAtLeastOne`, `classExclusive` and `classAtLeastOne` return it.
- [ ] The thor returns-block mark is tightened.
