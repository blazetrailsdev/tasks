---
title: "ruby-compat: rbObjIsKindOf answers true for a primitive of the class"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: refactor of working call sites"
---

## Context

`Module#===` (`vendor/ruby/v3.3.11/object.c:889` `rb_obj_is_kind_of`) has no single ruby-compat spelling that is right for every receiver, so
`ActiveRecord::Coders::ColumnSerializer#assert_valid_value`
(`vendor/rails/v8.0.2/activerecord/lib/active_record/coders/column_serializer.rb:45-50`,
`unless object.nil? || object_class === object`) is ported in
`packages/activerecord/lib/coders/column-serializer.ts:62-70` as

```ts
object == null || this._objectClass === Object || Object(object) instanceof this._objectClass;
```

One Ruby clause is two JS clauses. Each alternative fails a real case (found on trails PR 8542):

- `rbObjIsKindOf(object, klass)` (`packages/ruby-compat/lib/include.ts:926`) walks the prototype chain and does not consult
  `Symbol.hasInstance`, which CLAUDE.md § "Ruby protocol methods with a different JS mechanism" names as the port of an
  overridden `is_a?`. It reds 24 tests in `serialized-attribute.test.ts`, whose `HashObject` double defines `Symbol.hasInstance`.
- bare `object instanceof klass` is false for a primitive: `String === "x"` holds in Ruby.
- `Object(object) instanceof klass` is false for a null-prototype object against `Object` (a YAML-loaded mapping); it reds
  `yaml-serialization.test.ts` "roundtrip serialized column" on all three adapters.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `rbObjIsKindOf` honours `Symbol.hasInstance` and answers true for a null-prototype object against `Object`.
- `ColumnSerializer#assertValidValue` is one `rbObjIsKindOf` clause.
- `rbObjIsKindOf("s", String)` is still false.

## Acceptance criteria

- [ ] `rbObjIsKindOf` answers true for a primitive of the class (`String === "x"`, `Integer === 1`), with tests.
- [ ] `column-serializer.trails.test.ts`, `serialized-attribute.test.ts` and `yaml-serialization.test.ts` stay green.
