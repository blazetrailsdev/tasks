---
title: "activerecord: converge the 28 base-hosted rows parity:api:moves still reports"
status: ready
updated: 2026-09-30
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps:
  [
    "moves-counts-a-mixin-member-declared-on-the-host-interface-as-misplaced",
    "activerecord-inlined-bodies-report-becomes-a-gate",
  ]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:moves` reports activerecord methods that match but live in the wrong file. This story
owns the base-hosted pairs. The population was 298 when it was written; trails#8412, trails#8583,
trails#8585 and trails#8417 took out the false positives and the other pairs, and 29 rows are left at
trails `296bd62ad9` (measured 2026-12-28), all on `base.ts`. This story owns 28 of them; the other,
`typeForAttribute`, belongs to `activerecord-relocate-persistence-model-schema-counter-cache-bodies`:

- `querying.ts` (8): `find`, `findBy`, `findByBang`, `findSoleBy`, `createOrFindBy`, `createOrFindByBang`, `delete`, `where`
- `scoping/default.ts` (6): `defaultScopes` (3), `defaultScopeOverride` (3)
- `transactions.ts` (6): `_newRecordBeforeLastCommit` (2), `_lastTransactionReturnStatus` (2), `transaction`, `currentTransaction`
- `attribute-methods.ts` (2): `attribute`, `initInternals`
- `model-schema.ts` (1): `inheritanceColumn`
- `scoping.ts` (2): `defaultScopes`, `defaultScopeOverride`
- `attribute-methods/write.ts` (1): `attribute` (Rails' `attribute=`)
- `core.ts` (1): `connectionHandler`
- `scoping/named.ts` (1): `all`

## Acceptance criteria

- [ ] Each row is relocated to the file mirroring its defining `.rb`, or split into its own story when a pair exceeds this one.
- [ ] `pnpm parity:api:moves` reports 0 activerecord rows for these pairs.

## Verification

```bash
pnpm parity:api:extra --package activerecord && pnpm parity:api:moves && pnpm parity:api:extra:gate && pnpm lint --fix
```
