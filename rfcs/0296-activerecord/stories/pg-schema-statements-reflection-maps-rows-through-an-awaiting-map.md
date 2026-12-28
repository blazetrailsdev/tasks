---
title: "activerecord: PG indexes and unique_constraints build their rows in a loop, not a map"
status: blocked
updated: 2026-10-08
||||||| aa997e6ca
title: "activerecord: PostgreSQL indexes / foreign_keys / unique_constraints map their rows through an awaiting map"
status: blocked
updated: 2026-10-08
rfc: "0296-activerecord"
cluster: findings
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/lib/connection-adapters/postgresql/schema-statements.ts` `indexes` (`:201-289`)
builds its result with a `for … of` loop that pushes onto an array, and carries
`@missingRailsCall order:split,map` for it (`:200`). Rails is `result.map do |row|`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/schema_statements.rb:115-161`). The loop no longer awaits anything: `columns` comes from the
synchronous `decodeStringArray`. So a plain `result.map(...)` is enough, and no awaiting `map` is needed.

The same body differs from Rails in ways the receipt hides:

- `indkey` is split with `/\s+/` plus a `filter`, where Rails has `row[2].split(" ").map(&:to_i)`.
- The `inddef` captures are read through `match` and `?.[n]`, where Rails has `inddef.scan(...).flatten`.
- `columns` is rebuilt with `filter`, where Rails has `columns.reject!`.

`uniqueConstraints` in the same file passes `nullsNotDistinct || undefined` (`:1075`), where Rails passes the
boolean (`schema_statements.rb:763`), and it also builds its result in a loop where Rails has
`unique_info.map do |row|` (`:755`).

Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] `indexes` and `uniqueConstraints` map their rows with `map`, and the hand-written loops are gone.
- [ ] The `@missingRailsCall order:split,map` receipt is deleted; `pnpm parity:api:calls` green with no new row.
- [ ] `uniqueConstraints` passes `nullsNotDistinct` as the boolean.
- [ ] The three `indexes` deviations above are converged, or each is filed with its Rails line.
- [ ] The PostgreSQL schema-reflection tests pass on the PostgreSQL lane.
