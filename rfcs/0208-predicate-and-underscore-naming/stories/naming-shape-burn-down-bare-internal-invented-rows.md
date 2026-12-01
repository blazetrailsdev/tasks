---
title: "naming-shape-burn-down-bare-internal-invented-rows"
status: done
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: trails#10962
claim: "2026-12-01T14:27:10Z"
assignee: "ruby-compat-naming-shape-pairs-with-vendored-ruby"
blocked-by: null
closed-reason: null
---

## Context

trails#10958 (`naming-shape-invented-internal-needs-receipt`) made `dimensionOf`
(`scripts/api-compare/lint-naming-shape.ts`) count an `invented` `_` name that
carries a bare `@internal` with no `@noRailsEquivalent` receipt (CLAUDE.md
§ "A `?` or `_` in a name", rule 2(e)). Re-measured 2026-12-01 with
`pnpm parity:api:naming-shape --list <pkg> invented`: activerecord 70,
actionview 32, trailties 18, activemodel 17, activesupport 12. These include
`_materializeDeferredDistinctPkPredicates`, `_loadResult` and `_fromLimitedIds` in
`packages/activerecord/lib/relation.ts`. The gate holds them at the merge-base,
but they are debt.

## Acceptance criteria

- [ ] Each surfaced row is converged: renamed to its Rails name, folded into the
      Rails method, or made TS-private. Only a row that has no Rails counterpart
      is receipted `@internal` + `@noRailsEquivalent PERMANENT|CONVERGEABLE`.
- [ ] `--list` reports `invented 0` for activesupport, activemodel and trailties.
      For activerecord and actionview, either reach 0 or file the remainder.
