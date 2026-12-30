---
title: "A generated attribute reader yields to a superclass's method, so read_attribute_for_serialization is not send"
status: draft
updated: 2026-12-30
rfc: "0295-activemodel"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `read_attribute_for_serialization` is `send(key)`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/serialization.rb:167-169`).
Trails' `readAttributeForSerialization`
(`packages/activemodel/lib/serialization.ts:126`) first works out whether a
method shadows the attribute's generated reader, compares the two modules'
places in the ancestry, and reads the attribute itself when the generated one
comes first. trails#12054 put a per-prototype memo (`_shadowedReaders`, `:124`)
in front of that walk; the memo exists only because the walk does.

The walk compensates for `defineMethodAttribute`
(`packages/activemodel/lib/attribute-methods.ts:648`), which returns without
defining the reader when `isDefinedByAClassBody` (`:613`) finds the name on ANY
class in the prototype chain, a superclass included. In Rails the generated
methods live in a module included into the class that declares the attribute
(`generated_attribute_methods`,
`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_methods.rb:400-402`),
so they override a superclass's method and lose only to the class's own body.

Observed on Active Model at trails#12054's head:

    class Named extends Model { name() { return "method"; } }
    class Badge extends Named { static { this.attribute("name", "string"); } }
    typeof new Badge({ name: "rails" }).name  // "function"; Ruby answers "rails"

`serializableHash()` answers `{ name: "rails" }` for the same record, so the
reader and the serialization disagree. The done story
`serializable-attributes-drops-module-owned-method-names` added the ancestry
walk; its tests must keep passing.

## Acceptance criteria

- An attribute declared on a class whose superclass defines a method of that
  name reads as the attribute (`badge.name` is `"rails"`), and a method in the
  declaring class's own body still wins, as in Ruby.
- The same holds for a method that comes from a module included in the class,
  ordered by the ancestry as Ruby orders it.
- `readAttributeForSerialization` is `rbFSend(this, key)`: the ancestry walk,
  `_shadowedReaders` and its `@perf` tag are deleted.
- The serialization tests in `packages/activemodel/test/serialization.trails.test.ts`
  and `packages/activerecord/test/cases/json-serialization.trails.test.ts` pass
  unchanged.
