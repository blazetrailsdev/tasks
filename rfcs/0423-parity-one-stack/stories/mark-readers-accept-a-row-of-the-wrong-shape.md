---
title: "A mark of the wrong shape silently passes the extra-surface gate"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11918
claim: "2026-12-27T02:38:34Z"
assignee: "mark-readers-accept-a-row-of-the-wrong-shape"
blocked-by: null
closed-reason: null
---

## Context

`internalViolations` (`packages/parity/lib/api-compare/extra-surface-mark.ts:464`) compares `now > mark` and
`now < mark`. `loadInternalMarks` (`:496`) reads each package's `parity/extra-surface-internal-mark.json` with
`readPackageMarks<number>`, which does not check the value. A mark that is not a number makes both comparisons
false, so the package is never reported as grown, stale or unmarked.

trails#11899 hit this. The new package's file first held `{ "total": 0, "byFile": {} }`, the shape the
param-name and arm-throw marks use. The gate passed and printed `internal 0/[object Object]`. Measured with that
function: a mark of `{ total: 0, byFile: {} }` against a count of 5 gives no violation, and a mark of `0` against
the same count gives `internal: mark 0, current 5`. The file was corrected before merge.

## Acceptance criteria

- [ ] An `extra-surface-internal` mark that is not a non-negative integer fails `pnpm parity:api:extra:gate` and names the package and the file.
- [ ] The other `<gate>-mark.json` readers that use `readPackageMarks` refuse a row of the wrong shape in the same way.
- [ ] A test fails without the check for a mark of `{ "total": 0, "byFile": {} }`.
