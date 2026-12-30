---
title: "An infinite or NaN default in schema.rb matches the port's schema.ts"
status: done
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12087
claim: "2026-12-30T21:19:40Z"
assignee: "app-parity-schema-level-applies-app-inflections"
blocked-by: null
closed-reason: null
---

## Context

An infinite or NaN default in `db/schema.rb` never matches the port. For
`t.float "f", default: ::Float::INFINITY` against `t.float("f", { default: Infinity })`,
app-parity reports

```text
default: {"$code":"::Float::INFINITY"} → {"$code":"Infinity"}
```

and the same for `::Float::NAN` against `NaN`. `DumpReader#literal`
(`packages/app-parity/lib/extract-ruby-app.rb`) keeps any node it does not know as
`{ "$code" => node.slice }`, and `schema-ts-parser.ts` does the same for the TypeScript
identifier, so the two spellings of one value are compared as text.

Rails writes `::Float::INFINITY`, `-::Float::INFINITY` and `::Float::NAN`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/type/float.rb:44-51`, and
`type_cast_for_schema` in `postgresql/oid/date.rb` and `oid/date_time.rb`). The
`structure.sql` reader already returns the TypeScript spelling (trails#12075,
`castDefault` in `packages/app-parity/lib/sql-types.ts`), so only the `schema.rb` path is off.
`schema-dump-writes-infinity-as-typescript` fixes the port's dumper, not this comparison.

## Acceptance criteria

- [ ] `::Float::INFINITY`, `-::Float::INFINITY` and `::Float::NAN` in `schema.rb` match
      `Infinity`, `-Infinity` and `NaN` in `schema.ts`, for float, date and datetime columns.
- [ ] `Infinity` against `-Infinity` is still reported as a mismatch.
