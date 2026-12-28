---
title: "FromUser#_value_for_database inlines Type::SerializeCastValue.serialize and drops its rescue-nil arm"
status: draft
updated: 2026-09-20
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails dispatches through the module function (`activemodel/lib/active_model/attribute.rb`):

```ruby
class FromUser < Attribute
  private
    def _value_for_database
      Type::SerializeCastValue.serialize(type, value)
    end
end
```

`SerializeCastValue.serialize` now has Rails' body, `rescue nil` arm included
(`packages/activemodel/lib/type/serialize-cast-value.ts`). The caller still inlines it
(`packages/activemodel/lib/attribute.ts:292-298`) and calls
`itselfIfSerializeCastValueCompatible()` unguarded, so a type that does not define it throws
`TypeError` where Rails falls through to `serialize`. That is why `InscribingType` extends `ValueType`
in `packages/activemodel/test/attribute.test.ts:10`, where Rails writes a bare class
(`activemodel/test/cases/attribute_test.rb:7-22`).

## Acceptance criteria

- [ ] `FromUser#_valueForDatabase` is `return SerializeCastValue.serialize(this.type!, this.value());`
      and holds no compatibility test of its own.
- [ ] `InscribingType` is a bare class, as Rails writes it, with its assertions unchanged.
- [ ] `pnpm parity:api:calls` shows the delegation restored and gains no baseline row.
- [ ] `pnpm parity:test -- --package activemodel --assertions` reports 0 mismatches for
      `attribute_test.rb`.
