---
title: "Three state-machines internal marks are objects, so the gate cannot fail"
status: closed
updated: 2027-01-01
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Done in trails#11918: the three marks are numbers, and loadInternalMarks refuses a mark that is not a count. Checked on trails 00ffb1e3a4, 2027-01-01."
---

## Context

Three packages commit their `internal` extra-surface mark in the wrong shape, so
`pnpm parity:api:extra:gate` cannot fail on that dimension for them:

- `packages/state-machines-activemodel/parity/extra-surface-internal-mark.json`
- `packages/state-machines-audit-trail/parity/extra-surface-internal-mark.json`
- `packages/state-machines-activerecord/parity/extra-surface-internal-mark.json`

Each holds `{ "total": 0, "byFile": {} }` under the package name. The gate reads
a number there, as in `packages/state-machines/parity/extra-surface-internal-mark.json`
(`{ "state-machines": 0 }`).

`loadInternalMarks` (`packages/parity/lib/api-compare/extra-surface-mark.ts:496`)
casts the JSON with `readPackageMarks<number>` and does not check it.
`internalViolations` (`:480-481`) then compares `now > mark` and `now < mark`,
and both are false against an object. The gate prints OK:

```text
state-machines-activemodel ... internal 0/[object Object]
state-machines-activerecord ... internal 3/[object Object]
state-machines-audit-trail ... internal 0/[object Object]
```

state-machines-activerecord already measures 3 against an intended 0. From the
code, `tightenedInternal` (`:491`) would also write `NaN` for these packages,
because it calls `Math.min` on the object.

Seen in the gate's output while checking trails#11921.

## Acceptance criteria

- The three mark files hold a number under the package name.
- The three `internal` names state-machines-activerecord measures are read
  against the gem's private methods and converged or receipted. Its mark is the
  resulting measurement, not a blanket 3.
- `loadInternalMarks` throws, naming the file, on a mark that is not a
  non-negative integer, with a test that fails before the change.
- `pnpm parity:api:extra:gate` prints no `[object Object]`.
