---
title: "db/schema.ts writes an infinite or NaN default as TypeScript"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: models-dump
packages: [activerecord, activemodel]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12129
claim: "2026-12-31T17:29:51Z"
assignee: "app-parity-reads-calls-on-block-parameters-and-self"
blocked-by: null
closed-reason: null
---

## Context

A PostgreSQL column with `default 'Infinity'` is dumped as

```ts
t.float("credit", { default: ::Float::INFINITY, null: false });
```

That is Ruby. Node, `tsc` and `ar db:schema:load` all refuse the whole file, so one such
column makes `db/schema.ts` useless. `typeCastForSchema` returns the Ruby text in
`packages/activemodel/lib/type/float.ts:20` and in the `date`, `date-time` and `range`
types under `packages/activerecord/lib/connection-adapters/postgresql/oid/`. Rails writes
it because its dump is Ruby
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/float.rb:44`). The port's dump
is TypeScript, as its strings and hashes already are.
`schema dump with column infinity default`
(`packages/activerecord/test/cases/schema-dumper.test.ts:1172`) asserts the Ruby text.

## Acceptance criteria

- [ ] The dump holds `Infinity`, `-Infinity` and `NaN`, for float, decimal, date, datetime
      and range columns.
- [ ] The dumped file parses, and `db:schema:load` gives back the same defaults on
      PostgreSQL. A test does the whole round trip.
- [ ] The existing test keeps its name, and asserts the TypeScript spelling.
- [ ] No other `typeCastForSchema` returns text that is not TypeScript, or the PR fixes
      it.
