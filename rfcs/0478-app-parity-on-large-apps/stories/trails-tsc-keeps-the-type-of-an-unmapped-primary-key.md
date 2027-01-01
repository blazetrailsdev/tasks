---
title: "trails-tsc reads a primary key type it does not know as bigint"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12182
claim: "2027-01-01T20:21:39Z"
assignee: "trails-tsc-keeps-the-type-of-an-unmapped-primary-key"
blocked-by: null
closed-reason: null
---

## Context

Found in trails#12165. `synthesizePk`
(`packages/activerecord-cli/lib/tsc-wrapper/schema-ts-parser.ts:88-95`) replaces an `id`
type that `ATTRIBUTE_TYPE_MAP` (`lib/type-virtualization/type-registry.ts:7`) does not
have with `DEFAULT_PK_TYPE`, `bigint`. So `trails-tsc` types the primary key of
`createTable("authors", { id: "ulid" })`, or of a PostgreSQL enum primary key
(`id: { type: "enum", enumType: "..." }`), as a bigint key, though its value is a string.
`primaryKeyTsType` (`lib/type-virtualization/synthesize.ts:431`) makes that `number`.
An ordinary column of the same type keeps its type and reads as `unknown`
(`type-registry.ts:37`).

Rails dumps the real type of any primary key that is not the default one:
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_dumper.rb:17`,
`column_spec_for_primary_key`. `ar models:dump` already keeps it: `primaryKeyFor` in
`lib/tsc-wrapper/schema-ts-model-parser.ts` reads `idTypeOf(opts)`.

`bigserial` and `bigint` are not in the map either and have to stay `bigint`. The test
"id: 'integer' keeps its type; an id type the registry does not map stays the default" in
`test/tsc-wrapper/schema-ts-parser.test.ts` pins `bigserial`.

## Acceptance criteria

- [ ] `synthesizePk` gives the `id` type the schema names, with `serial` as `integer` and
      `bigserial` as `bigint`, and the default only when the schema names none.
- [ ] `trails-tsc` types a `ulid` or enum primary key as it types an ordinary column of that
      type, never as a bigint key.
- [ ] `primaryKeyFor` uses that type instead of its own `SERIAL_TYPES` mapping.
- [ ] Tests cover `ulid`, an enum key, `serial`, `bigserial`, `bigint` and no `id` option.
