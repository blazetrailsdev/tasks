---
title: "app-parity-matches-range-and-byte-defaults"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12139
claim: "2026-12-31T23:51:40Z"
assignee: "app-parity-matches-range-and-byte-defaults"
blocked-by: null
closed-reason: null
---

## Context

`db/schema.ts` holds a range default as `new Range(1, 10, true)` and a byte default with an unprintable byte as
`new Uint8Array([27, 0, 255])` (`typeCastForSchema` in
`packages/activerecord/lib/connection-adapters/postgresql/oid/range.ts` and `packages/activemodel/lib/type/value.ts`;
`schema-dump-writes-infinity-as-typescript`). `db/schema.rb` holds the same defaults as `1...10` and `"\e\x00\xFF"`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/oid/range.rb`,
`type_cast_for_schema`).

`trails-parity` does not read the two spellings as one value:

- `packages/activerecord-cli/lib/tsc-wrapper/schema-ts-parser.ts:251` (`literalValue`) gives
  `{ $code: "new Range(1, 10, true)" }`.
- `packages/app-parity/lib/extract-ruby-app.rb:717` (`SchemaVisitor#literal`) gives `{ $code: "1...10" }`, so a correct
  port of the column is a mismatch.
- `packages/app-parity/lib/scaffold-schema.ts:26` (`isWritable`) rejects `1...10`, so `scaffold` writes the column as a
  `TODO`.

## Acceptance criteria

- [ ] A column whose default is a range compares as equal in `schema.rb` and the dumped `schema.ts`, for `..` and `...`,
      `nil` and infinite bounds, and numeric, date and time bounds.
- [ ] A byte default compares as equal too, printable or not.
- [ ] `scaffold` writes both defaults, and imports `Range` when it writes one.
- [ ] A bound beside a date that Rails dumps as `::Float::INFINITY` equals the `null` that trails dumps.
- [ ] A test holds each form, and a different default is still a mismatch.
