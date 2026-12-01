---
title: "naming-shape-burn-down-ar-actionview-actionpack-invented"
status: in-progress
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps:
  - ruby-compat-naming-shape-pairs-with-vendored-ruby
deps-rfc: []
est-loc: null
priority: null
pr: trails#10970
claim: "2026-12-01T15:59:28Z"
assignee: "naming-shape-burn-down-ar-actionview-actionpack-invented"
blocked-by: null
closed-reason: null
---

## Context

trails#10958 made the naming-shape gate count bare-`@internal` invented `_` names. The bundle that took activesupport, activemodel, trailties and ruby-compat to 0 (story `naming-shape-burn-down-bare-internal-invented-rows`) also taught the labeller to pair `extend`ed modules, a concern's `ClassMethods` / host interfaces, `_run_*_callbacks` and package-wide Rails `_names`. After that, `pnpm parity:api:naming-shape --list <pkg> invented` still reported (2026-12-01): activerecord 52, actionview 20, and in actionpack: actioncontroller 44, actiondispatch 6, abstractcontroller 1. Examples: `relation.ts` `_loadResult`, `_fromLimitedIds`, `_materializeDistinctPkIds`; `base.ts` `_touchRecord`, `_enumMethodsModule`; actionview `test-case.ts` `__view`, `_helpersForModification`.

## Acceptance criteria

- [ ] Each row is converged: renamed to its Rails name, folded into the Rails method, or made TS-private. Only a row with no Rails counterpart is receipted `@internal` + `@noRailsEquivalent PERMANENT|CONVERGEABLE`.
- [ ] `--list` reports `invented 0` for activerecord, actionview and actionpack. Split per package if it does not fit in one PR.
