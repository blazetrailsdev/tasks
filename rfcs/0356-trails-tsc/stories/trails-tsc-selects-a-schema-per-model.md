---
title: "trails-tsc: per-model schema selection when two databases hold a same-named table"
status: closed
updated: 2026-12-28
rfc: "0356-trails-tsc"
cluster: null
packages: [trails-tsc]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at 296bd62ad9): trails#9618 added --schema <path>=<Base>. A model that descends from the base reads only that file's tables (packages/activerecord-cli/lib/tsc-wrapper/cli.ts:73-86, packages/activerecord-cli/lib/type-virtualization/virtualize.ts:218), and a table in two files with no base is still refused (cli.ts:88-112). Tests are in packages/activerecord-cli/test/tsc-wrapper/schema-scopes.trails.test.ts and test/type-virtualization/virtualize.trails.test.ts. trailmap already builds with db/statsSync_schema.ts=StatsSyncRecord."
---

## Context

Since trails#8954, `trails-tsc` accepts `--schema` more than once and merges the files' tables into one flat record. A table that appears in two files is refused, because one name cannot be typed against two sets of columns. Two databases can legitimately each have a table with the same name. Rails picks a model's database through `connects_to` on its abstract base class (activerecord/lib/active_record/connection_handling.rb), so each model reads the columns of its own database.

## Acceptance criteria

- A schema file can be tied to an abstract base class, for example `--schema Hub=db/hub_schema.ts`. Models that descend from that class look up their table only in that file.
- A table name that appears in two files is accepted when each file is tied to a different base class. It is still refused when the files are not tied to a base class.
- Add tests in `cli.test.ts` and `virtualize.trails.test.ts`.
- Start this only when an app actually has a table name in two of its databases.
