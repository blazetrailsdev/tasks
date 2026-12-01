---
title: "naming-shape: count an invented _ name with @internal but no @noRailsEquivalent receipt"
status: done
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#10958
claim: "2026-12-01T13:07:22Z"
assignee: "converge-callback-chain-backref-and-primary-abstract-reset"
blocked-by: null
closed-reason: null
---

## Context

CLAUDE.md § "A `?` or `_` in a name" rule 2(e): a leading-`_` name with no Rails counterpart needs `@internal` PLUS a `@noRailsEquivalent PERMANENT|CONVERGEABLE` receipt. `scripts/api-compare/lint-naming-shape.ts:54-61` (`dimensionOf`) returns null for any `invented` declaration with `m.internal === true`, so an invented `_` name with bare `@internal` is never counted. Seen on trails#10928: `_materializeDeferredDistinctPkPredicates`, `_loadResult`, `_fromLimitedIds` in `packages/activerecord/lib/relation.ts` dropped off `--list` with `@internal` only.

## Acceptance criteria

- [ ] `dimensionOf` counts an `invented` row as debt unless it carries both `@internal` and a `@noRailsEquivalent` receipt (the extractor must expose the receipt on `MethodInfo`).
- [ ] Unit test covering bare-`@internal` invented vs receipted.
- [ ] Marks re-measured; any newly surfaced rows receipted or converged in enrolled packages.
