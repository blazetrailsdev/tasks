---
title: "activerecord: the CONVERGEABLE receipts in model-schema.ts, base.ts and attribute-methods/primary-key.ts"
status: ready
updated: 2026-09-30
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: ["sync-reads-of-async-reflection-retire-with-rfc-0073"]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Eight `@noRailsEquivalent CONVERGEABLE` receipts name this story (trails `296bd62ad9`, 2026-12-28), in
`packages/activerecord/lib/`:

- `base.ts:462` `ensureSchemaLoaded`: the schema load Ruby performs synchronously from `method_missing`.
- `model-schema.ts:81` `buildPkWhere`, `:102` `buildPkWhereNode` and `:129` `buildWhereNodeFromConstraints`: the predicate Ruby builds through `predicate_builder` in `_update_record` (`persistence.rb`).
- `model-schema.ts:544` `loadSchemaFromAdapter`: the async half of `ModelSchema#load_schema!`.
- `model-schema.ts:675` `cachedTableExists`: the cache-only view of the async `table_exists?`.
- `attribute-methods/primary-key.ts:133` `getPrimaryKeyAttr` and `:165` `setPrimaryKeyAttr`: `primary_key` and `primary_key=` as `this`-typed functions.

Two `@inventedArm ensureSchemaLoaded` receipts name it too: `packages/activerecord/lib/relation.ts:520` and
`packages/solid-queue/lib/batch.ts:113`.

These are the async-reflection seams around `load_schema!` / `primary_key` / `_update_record`'s predicate. CLAUDE.md § "Schema reflection peeks at a warm cache" ratifies the _peek_; anything else converges. `sync-reads-of-async-reflection-retire-with-rfc-0073` (RFC 0296, blocked) owns the retirement of the sync lease behind some of them.

## Acceptance criteria

- [ ] Each of the ten receipts above converges onto the Rails shape its receipt names (the helper folded back into the Rails method, the slot read through the Rails accessor, the method renamed to Rails' name), and the receipt is deleted with it.
- [ ] Where one site genuinely cannot converge in this story, it is filed as its own story in this RFC and its receipt re-tagged `CONVERGEABLE <that-story>` — never left as prose, never PERMANENT.
- [ ] `pnpm parity:api:extra:gate` stays rowless; `:calls` and `:calls:args` green.

## Verification

```bash
pnpm parity:api:extra:gate && pnpm parity:api:receipts:gate && pnpm parity:api:reasons && pnpm parity:api:calls:args
```
