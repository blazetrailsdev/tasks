---
title: "The committed schema dumps match what db:migrate writes"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`db/schema.ts:16`, `db/hub_schema.ts:16` and `db/statsSync_schema.ts:16` open with `Schema.get(8)`. The installed `@blazetrails/*` dumps `Schema.get(8.1)`, so `pnpm db:migrate` with nothing pending still edits `db/hub_schema.ts`. Whoever migrates next gets an unrelated change in their diff, or has to undo it by hand.

`rails/db/stats_schema.rb` reads `db/statsSync_schema.ts`, and defines its schema at `ActiveRecord::Schema[8.0]`.

## Acceptance criteria

- [ ] `pnpm db:migrate` and `bin/trails db:prepare` with nothing pending leave the working tree clean.
- [ ] The Rails suite, which loads `db/statsSync_schema.ts`, still passes.
