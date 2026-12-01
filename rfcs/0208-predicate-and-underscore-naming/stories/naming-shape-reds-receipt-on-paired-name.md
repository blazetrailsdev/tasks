---
title: "naming-shape-reds-receipt-on-paired-name"
status: in-progress
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10977
claim: "2026-12-01T18:40:05Z"
assignee: "naming-shape-burn-down-remaining-ar-actionpack-port-rows"
blocked-by: null
closed-reason: null
---

## Context

`nameShape` (`scripts/api-compare/naming-shape.ts`) returns `receipted` for any declaration with a `@noRailsEquivalent` tag, before it pairs the name. trails#10911 pinned that order with the test "labels a receipted name receipted, even when it mirrors an ivar". Since trails#10962, `extra-surface.ts` exempts every `_`-prefixed receipt from its stale-tag check (`namingShapeReceipt`), because naming-shape rule 2(e) requires those receipts. As a result, a `@noRailsEquivalent` on a `_` name that does pair with a Ruby ivar or `_method` is reported by neither gate.

## Acceptance criteria

- [ ] An operator decision on whether a receipt on a name that pairs (`ivar`, `rails-underscore`, `private-helper`) is debt.
- [ ] If it is: `nameShape` labels such a declaration `receipted-counterpart`, `lint-naming-shape.ts` counts it in a new dimension, and the #10911 test is updated to match.
