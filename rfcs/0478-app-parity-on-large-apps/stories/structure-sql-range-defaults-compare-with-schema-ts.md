---
title: "structure-sql-range-defaults-compare-with-schema-ts"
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

`schema.rb` and `schema.ts` range defaults compare as one value (`rangeOf` in `packages/app-parity/lib/schema.ts`), but
a `db/structure.sql` range default does not. `castDefault` in `packages/app-parity/lib/sql-types.ts` has no range arm, so
`'[1,10)'::int4range` is the string `[1,10)`, and a correct port, `new Range(1, 10, true)`, is a mismatch.
Rails reads the bounds in `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/oid/range.rb`
(`cast_value`, `extract_bounds`, `sanitize_bounds`).

## Acceptance criteria

- [ ] A PostgreSQL range default of `structure.sql` gives the `$range` value that `schema.rb` gives for the same column,
      with its bounds cast by the subtype (integer, decimal, date and timestamp).
- [ ] An empty or infinite bound gives what Rails dumps for it.
- [ ] A test compares each against a dumped `schema.ts`, and a different default is still a mismatch.
