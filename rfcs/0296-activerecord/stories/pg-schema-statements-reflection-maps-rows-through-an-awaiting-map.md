---
title: "activerecord: PG indexes maps its rows through an awaiting map"
status: blocked
updated: 2026-10-08
rfc: "0296-activerecord"
cluster: findings
packages: ["activerecord"]
deps: ["preloader-through-records-by-owner-map-awaits-each-loader"]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: "parked by owner 2026-10-08: clears a receipt with no behaviour change; resume on an owner decision"
closed-reason: null
---

## Context

Surfaced by the `activerecord-audit-permanent-receipts-ca-drivers` audit: the 3 receipts below were
`@missingRailsCall … — PERMANENT`, no CLAUDE.md section ratifies them, and they are re-tagged
`CONVERGEABLE` onto this story.

`packages/activerecord/lib/connection-adapters/postgresql/schema-statements.ts`:

- `indexes` — `order:split,map`. Rails maps the result
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/schema_statements.rb:113-161`,
  `result.map do |row| … end`), and `split` / the inner `map` run inside that block.
- `foreignKeys` — `order:unquoteIdentifier,map` (`schema_statements.rb:600-626`, `fk_info.map do |row|`).
- `uniqueConstraints` — `order:split,map` (`schema_statements.rb:710-724`, `unique_info.map do |row|`).

In trails each block awaits `columnNamesFromColumnNumbers`, so all three bodies are `for … of` loops that
push onto an array: a sequential `map` with no `map` call, which puts the first `map` the gate sees after
the calls Rails makes inside it. `Promise.all(rows.map(...))` would emit the call but start every lookup
at once on one connection.

This is the shape `preloader-through-records-by-owner-map-awaits-each-loader` already owns for the
preloader: ruby-compat has no awaiting `map`, and that story adds one. This story depends on it.

The same three bodies deviate in ways the order row hides, and they are in front of whoever does this:

- `indexes` splits `indkey` with `/\s+/` plus a `filter` where Rails has `row[2].split(" ")` (`:106`),
  reads the `inddef` captures through `match` and `?.[n] ?? ""` where Rails has `scan(...).flatten`
  (`:111`), builds `columns` with `filter` where Rails has `reject!` (`:123`), and passes
  `include` / `nullsNotDistinct` / `comment` through hand-written ternaries where Rails has
  `.presence` / `.present?` (`:146-148`).
- `foreignKeys` reads `conkey` / `confkey` with `replace(/[{}]/g, "").split(",")` where Rails has
  `scan(/\d+/).map(&:to_i)` (`:602-603`).
- `uniqueConstraints` passes `nullsNotDistinct || undefined` where Rails passes the boolean (`:719`).

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- The receipts on `foreignKeys` and `uniqueConstraints` are gone. Only `indexes` still carries one (`packages/activerecord/lib/connection-adapters/postgresql/schema-statements.ts:200`).

## Acceptance criteria

- [ ] `indexes` maps its rows through the awaiting `map` the dependency adds, and the hand-written loop is gone.
- [ ] Its `@missingRailsCall order:split,map` receipt is deleted; `pnpm parity:api:calls` green with no new row.
- [ ] The `indexes` deviations listed above are converged in the same PR, or each is filed with its Rails line.
- [ ] The PostgreSQL schema-reflection tests pass on the PostgreSQL lane.

## Verification

```bash
pnpm parity:api:calls && pnpm vitest run packages/activerecord/test/cases/connection-adapters/postgresql/schema-statements.trails.test.ts
```
