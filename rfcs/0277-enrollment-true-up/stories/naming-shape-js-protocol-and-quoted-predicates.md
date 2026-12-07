---
title: "JS protocol members are receipted and the stray quoted predicate converges"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11230
claim: "2026-12-07T15:01:13Z"
assignee: "call-args-ivar-equality-requires-ivar-ref"
blocked-by: null
closed-reason: null
---

## Context

`enroll-naming-shape-all-packages` enrolled every package directory in `enrollment.namingShape` (`parity.config.ts`). The gate (`packages/parity/lib/api-compare/lint-naming-shape.ts`) only stops debt rising per changed file, so existing debt is held, not converged. `pnpm parity:api:naming-shape --list` reports these 7 rows (`package/file:line name (Ruby counterpart)`) for CLAUDE.md § "A `?` or `_` in a name" rule 5: a JS protocol member carries `@noRailsEquivalent PERMANENT` citing its ratifying section; rule 1: a quoted `"foo?"` member only where Ruby also defines bare `foo` or on a ratified Proxy row.

The per-package `<package>-surfaced-deviations` buckets do not exist for most of these packages, so the debt is filed here.

```text
activestorage/app/models/active-storage/filename.ts:54 toJSON (no Rails counterpart)
globalid/global-id.ts:138 toJSON (no Rails counterpart)
globalid/global-id.ts:143 [Symbol.toPrimitive] (no Rails counterpart)
nokogiri/xml/document.ts:471 [Symbol.dispose] (no Rails counterpart)
nokogiri/xml/node-set.ts:273 [Symbol.iterator] (no Rails counterpart)
vite-assets/missing-entrypoint-error.ts:8 toJSON (no Rails counterpart)
thor/base.ts:268 strictArgsPosition? (no Rails counterpart)
```

## Acceptance criteria

- Every row above is gone from `pnpm parity:api:naming-shape --list`, each fixed per the rule cited above.
- Renamed members keep every caller and test compiling; `pnpm parity:changed` is green for each touched package.
- Split into per-package PRs within the LOC ceiling; each PR names this story.
