---
title: "mark-gate-admits-a-new-non-zero-key"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11840
claim: "2026-12-25T03:15:17Z"
assignee: "arity-pool-compares-a-getter-with-a-dependency-homonym"
blocked-by: null
closed-reason: null
---

## Context

`raises` (`packages/parity/lib/mark-raises.ts`) skips a key its base copy lacks: "a key `base` lacks is
new". The gates read an absent key as 0: `exceedances`
(`packages/parity/lib/api-compare/lint-ambiguous-parents.ts:51`, `marks[pkg] ?? 0`, also used by the
`predicates` and `exports` gates) and the `byFile` marks of `param-name-mark.ts:105` and
`arm-throw-mark.ts:155`. So hand-adding `"actioncontroller": 5` to `predicate-kind-mark.json` admits five
rows and `pnpm parity:marks` stays green. Found in the review of trails#11805, whose story
`mark-registers-accept-an-upward-hand-edit` asked for a new key to stay green.

Two kinds of new key are right and must not need a receipt each: enrolling a package in a register that
records every package (`extra-surface-mark.json`), and a file move, which drops one `byFile` key and adds
another of the same count.

No Rails counterpart; this is the repo's own tooling.

## Acceptance criteria

- A new non-zero key in a register whose gate reads an absent key as 0 fails `parity:marks`, naming the
  register, the key and `0 → n`, unless a `Raises-mark:` trailer receipts it.
- A `byFile` key added by a file move, whose old key left with at least that count, stays green.
- Enrolling a package in a register that requires a row for each package stays green, or is receipted.
- A test covers each case.
