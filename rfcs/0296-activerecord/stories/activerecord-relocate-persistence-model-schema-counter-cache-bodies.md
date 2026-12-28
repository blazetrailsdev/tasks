---
title: "activerecord: move six model_schema.rb bodies off base.ts"
status: ready
updated: 2026-09-30
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: ["activerecord-converge-schema-load-and-primary-key-convergeable-receipts"]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:extra --package activerecord` lists "inlined module bodies": a Ruby module member whose
TS body sits on an including class's file instead of the file mirroring the module. CLAUDE.md §
"Decomposition" requires the body in the module's file, reached through `include()` / `this`-typed
functions.

The `persistence.rb` and `counter_cache.rb` rows this story listed are gone. Six `model_schema.rb` rows
remain on `packages/activerecord/lib/base.ts` at trails `296bd62ad9` (measured 2026-12-28):
`_ignoredColumns`, `_onlyColumns`, `_protectedEnvironments`, `_sequenceName`, `_tableName` and
`typeForAttribute`. The remaining activerecord rows, from other modules, belong to
`inlined-from-bucket-enroll-all`. `typeForAttribute` is also a `parity:api:moves` row; it is this story's,
not `activerecord-converge-moves-residue-base-hosted`'s.

## Acceptance criteria

- [ ] Each body lives in `model-schema.ts`, and the host reaches it through `include()` / `Included<>` or a `this`-typed function assigned to the class, with no delegation wrapper.
- [ ] `pnpm parity:api:extra --package activerecord` lists none of these rows; activerecord stays rowless on `parity:api:extra:gate`.
- [ ] No behaviour change: the touched test files are green on SQLite.

## Verification

```bash
pnpm parity:api:extra --package activerecord && pnpm parity:api:moves && pnpm parity:api:extra:gate && pnpm lint --fix
```
