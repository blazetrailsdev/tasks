---
title: "trails-tsc-types-a-non-scalar-primary-key"
status: in-progress
updated: 2027-01-02
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12194
claim: "2027-01-02T00:11:36Z"
assignee: "readiness-knows-what-gems-include-in-rails-classes"
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#12182. `primaryKeyTsType`
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:443`) renders the `id` member of
a model from the type of its primary key. Since trails#12182 a type `tsTypeFor` reads as `unknown`
becomes `PrimaryKeyScalar`, but a mapped type that is not a scalar is rendered as it is:
`id: "binary"` gives `declare id: Uint8Array`, and `inet`, `date`, `datetime`, `timestamp`, `float`
and `boolean` give types outside the union too (`lib/type-virtualization/type-registry.ts:7`).
None is assignable to `Base#id: PrimaryKeyValue`
(`packages/activerecord/lib/base.ts:281-283,1417`), so the model does not compile (TS2416).

Rails accepts any column type as a primary key
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:387`,
`set_primary_key`) and dumps it under its real type (`abstract/schema_dumper.rb:17`,
`column_spec_for_primary_key`).

## Acceptance criteria

- [ ] `trails-tsc` compiles a model whose primary key, or a member of its composite primary key, has
      any type in `ATTRIBUTE_TYPE_MAP`.
- [ ] `id` has a type that admits the value the key really reads as, either by widening
      `PrimaryKeyScalar` or by what `primaryKeyTsType` renders.
- [ ] Tests cover `binary`, `date`, `datetime` and a composite key with one such member, checked
      against the declared type of `Base#id`.
