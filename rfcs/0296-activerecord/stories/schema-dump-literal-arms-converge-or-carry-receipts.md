---
title: "Converge or receipt the arms the TypeScript schema dump adds"
status: draft
updated: 2026-12-31
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#12129 (`schema-dump-writes-infinity-as-typescript`) makes the schema dump hold TypeScript literals where Rails
dumps Ruby source. Three ported bodies got branches Rails does not have, and none carries the `@inventedArm` receipt that
[docs/parity-gates.md](docs/parity-gates.md) asks for ("An arm or call your body ADDS"). No gate reports a missing one.

- `packages/activemodel/lib/type/value.ts:68` `typeCastForSchema`: six `if`s and a ternary. Rails is `value.inspect`
  (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/value.rb:71-73`).
- `packages/activerecord/lib/connection-adapters/postgresql/oid/range.ts:36` `typeCastForSchema`: the
  `isQuoted && … ? "null" : bound` ternary. Rails interpolates the two bounds
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/oid/range.rb:16-21`).
- `packages/activerecord/lib/schema-dumper.ts:191` `header`: the `_isRange` ternary, in a method that has one
  `@inventedArm if` from before it (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/schema_dumper.rb:60-69`).

The converged shape is Rails' own: `typeCastForSchema` answers one expression per type, `RangeType#typeCastForSchema`
joins `boundForSchema(begin)` and `boundForSchema(end)`, and `header` has no branch on the content of the dump. Remove each
arm that can go before receipting the rest.

## Acceptance criteria

- [ ] Each of the three bodies has only the arms the TypeScript dump needs. An arm that a type's own override can answer
      moves there, as Rails has `type_cast_for_schema` per type.
- [ ] Each arm that stays has one `@inventedArm … — PERMANENT` tag on its declaration, and `pnpm parity:api:arms:report`
      shows no unreceipted arm for the three pairs.
- [ ] The PostgreSQL round trip in `packages/activerecord/test/cases/schema-dumper.trails.test.ts` still passes.
