---
title: "extend() records rbAttr's writer-only filler getter as a mixin reader, so a later extend overwrites a class's own redefined reader"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat", "actionpack"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rbAttr` (`packages/ruby-compat/lib/object.ts`, the `rb_attr` port, `vendor/ruby/v3.3.11/vm_method.c:1863`) builds a writer-only accessor through `defineAccessorHalf`, which also installs a getter that delegates to the next table. When `extend()` (`packages/ruby-compat/lib/include.ts`, `extendObject`) copies that member onto a class, it records `_helpers` as a mixin getter in `extendedKeys`, even though Ruby's `attr_writer` defines no reader at all.

Then a class that redefines its own singleton reader afterwards (Rails `redefine_singleton_method(:_helpers)`, `vendor/rails/v8.0.5.2/actionpack/lib/abstract_controller/helpers.rb:15-23`) is still treated as holding a mixin getter, and a later `extend` of a module with a `_helpers` reader (`ActionView::Rendering::ClassMethods`, `actionview/lib/rendering.ts`) overwrites it. In Ruby the singleton method outranks every extended module. trails#11193 worked around it by hand-writing `set _helpers(value) { rbObjIvarSet(this, "@_helpers", value) }` in `AbstractController::Helpers::ClassMethods` instead of `rbModAttrWriter({ prototype: ClassMethods }, "_helpers")`.

## Acceptance criteria

- [ ] `extend()` does not record a key as a mixin getter when the module's getter half is `rbAttr`'s delegating filler (or `rbAttr` writer-only stops installing one on a plain module), and a property a class defines on itself after the extend is not overwritten by a later extend.
- [ ] `packages/actionpack/lib/abstract-controller/helpers.ts` `ClassMethods` uses `rbModAttrWriter({ prototype: ClassMethods }, "_helpers")` (Rails `attr_writer :_helpers`, `helpers.rb:63`), and actionpack's helpers tests pass.
- [ ] A ruby-compat test covers: extend a plain module with `attr_writer :x`, define an own `x` getter on the class, extend another module with an `x` reader; the own getter survives.
