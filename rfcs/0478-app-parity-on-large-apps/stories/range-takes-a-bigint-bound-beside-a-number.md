---
title: "range-takes-a-bigint-bound-beside-a-number"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12154
claim: "2027-01-01T04:22:13Z"
assignee: "large-app-fixture-links-packages-before-it-scaffolds"
blocked-by: null
closed-reason: null
---

## Context

`new Range(9007199254740993n, Infinity, true)` does not type-check (TS2345): `Range`'s constructor in
`packages/ruby-compat/lib/range.ts` takes two bounds of one inferred type, and TypeScript infers `bigint` from the first.
A PostgreSQL `int8range` default gives this form in trails' own `db/schema.ts` (`typeCastForSchema` and `boundForSchema` in
`packages/activerecord/lib/connection-adapters/postgresql/oid/range.ts`) and in what `trails-parity scaffold` writes
(`render` in `packages/app-parity/lib/scaffold-schema.ts`). Rails dumps it too: `sanitize_bounds` keeps the infinity beside
an integer (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/oid/range.rb:125-130`).
A safe integer beside an unsafe one, `new Range(1, 9007199254740993n)`, has the same problem in the dump.

## Acceptance criteria

- [ ] A `Range` of a `bigint` and a `number`, infinite or not, type-checks in either order.
- [ ] A dumped `schema.ts` with such an `int8range` default type-checks.
- [ ] `Range<T>` still infers `T` from two bounds of one type.
