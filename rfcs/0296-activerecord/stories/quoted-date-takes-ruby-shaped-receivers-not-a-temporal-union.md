---
title: "activerecord: quoted_date takes Ruby-shaped receivers, not a Temporal union with private dispatch helpers"
status: draft
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Quoting#quoted_date`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/quoting.rb:174-188`)
sends `utc?`, `getutc`, `getlocal`, `to_fs` and `usec` to its receiver. trails'
`quotedDate` (`packages/activerecord/lib/connection-adapters/abstract/quoting.ts:208-222`) now does the
same: the seven private stand-ins are gone, and a Temporal value or a JS `Date`
answers those sends through ruby-compat's `TEMPORAL_METHOD_TABLE`
(`packages/ruby-compat/lib/object.ts:706`,
`packages/date/lib/time.ts:2323`). Checked against trails `296bd62ad9` on 2026-12-28.

One stand-in is left. The PostgreSQL `quoted_date`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/quoting.rb:143-146`)
reads `value.year`. trails calls a module-private `year(value)`
(`packages/activerecord/lib/connection-adapters/postgresql/quoting.ts:305`, used at `:142-143`),
because a `Temporal.Instant` and a JS `Date` answer no `year`
(`rbFSend(instant, "year")` raises `NoMethodError`).

## Acceptance criteria

- [ ] `year` is dispatched to the receiver as the abstract body's sends are, with
      a `year` entry for the `Temporal.Instant` and `Date` seats, and the private
      `year` function is deleted.
- [ ] A test covers a BCE `Temporal.Instant` and a BCE JS `Date` on PostgreSQL.
- [ ] `pnpm parity:api:calls` and `pnpm parity:api:calls:args` are green with no
      new row.
