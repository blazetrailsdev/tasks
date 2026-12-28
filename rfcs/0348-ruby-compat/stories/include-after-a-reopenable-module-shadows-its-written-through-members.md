---
title: "include-after-a-reopenable-module-shadows-its-written-through-members"
status: draft
updated: 2026-12-28
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#11988. `include(klass, mod)` skips a name whose own property on the includer is a write-through copy from a reopenable module. `rbModAppendFeatures` (`packages/ruby-compat/lib/include.ts`) overwrites an existing member only when `installed.has(key)`, and a reopenable module's copy is not in `trackedKeys`. So a module included after an attribute is defined does not shadow the generated reader:

    class Person extends Model {
      static {
        include(this, Attributes);
        this.attribute("greeting", "string");
        include(this, Greets); // Greets#greeting returns "Hi"
      }
    }
    new Person().greeting // the attribute; Ruby answers "Hi"

`rbModAncestors(Person)` already answers `[Person, Greets, generated module, …]`, so the ancestry is right and only the installed member is wrong. In Ruby the later `include` sits nearer in the ancestry (`rb_include_module`, `vendor/ruby/v3.3.11/class.c:1179`), and `generated_attribute_methods` is included once, at the first attribute (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_methods.rb`).

`readAttributeForSerialization` (`packages/activemodel/lib/serialization.ts`) sends the name, so serialization inherits the same wrong answer.

## Acceptance criteria

- A module included after a reopenable module shadows the names both define, for a method and for each accessor half. A class body's own member still wins.
- An `include.test.ts` case covers it, and a `serialization.trails.test.ts` case serializes the method's value for the class above.
- A name the reopenable module defines later does not overwrite the nearer module's member.
