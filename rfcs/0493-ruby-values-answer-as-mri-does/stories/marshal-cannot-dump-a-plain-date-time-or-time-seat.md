---
title: "date: Marshal cannot dump a Temporal.PlainDateTime (the DateTime seat)"
status: ready
updated: 2027-01-01
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: text-and-serialization
packages: ["date", "ruby-compat"]
deps: ["marshal-dump-temporal-instant-zoned-date-time-and-js-date"]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#8529 made a `Temporal.PlainDate`, the seat of `Date`, dump through Date's `marshal_dump`
(`vendor/ruby/v3.3.11/ext/date/date_core.c:7547-7567,9838`): `packages/date/lib/date.ts` assigns
`TEMPORAL_METHOD_TABLE["Temporal.PlainDate"].marshalDump`, and `w_class`
(`packages/ruby-compat/lib/marshal.ts`, `vendor/ruby/v3.3.11/marshal.c:572-588`) writes the constant
seated at the seat's class path. `Temporal.PlainDateTime` is the seat of `DateTime` in the same way
(`rbObjClass`, `packages/ruby-compat/lib/object.ts:119`) and has no entry, so
`Marshal.dump(Temporal.PlainDateTime.from("2016-01-01T01:02:03"))` still raises
`TypeError: no _dump_data is defined for class DateTime`. `Type::DateTime#cast_value` answers Temporal
values, so a cast `datetime` attribute a `UserProvidedDefault#marshal_dump`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute/user_provided_default.rb:39-48`) carries
is one.

`ruby -rdate -e 'p Marshal.dump(DateTime.new(2016,1,1,1,2,3))'` is
`"\x04\bU:\rDateTime[\vi\x00i\x03-\x7F%i\x02\x8B\x0Ei\x00i\x00f\f2299161"`.

The `Time` seats are out of scope: `marshal-dump-temporal-instant-zoned-date-time-and-js-date`
owns them, now that `marshal-userdef-and-time-dump` has landed. A probe on trails
`296bd62ad9` (2026-12-28) still raises for a `Temporal.PlainDateTime`.

## Acceptance criteria

- [ ] `Marshal.dump` of a `Temporal.PlainDateTime` goes through `DateTime`'s inherited
      `marshal_dump`, and `Marshal.load` of the result answers an equal `DateTime`.
- [ ] A test round-trips it.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

A `Temporal.PlainDateTime` raises "no \_dump_data is defined for class DateTime". This story extends the same dispatch as `marshal-dump-temporal-instant-zoned-date-time-and-js-date`, so it comes after it.
