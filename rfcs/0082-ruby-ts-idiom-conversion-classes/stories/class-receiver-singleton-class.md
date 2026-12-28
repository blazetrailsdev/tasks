---
title: "Converge rbObjSingletonClass for class receivers and port ClassAttribute's attached-module arm"
status: draft
updated: 2026-09-22
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rbObjSingletonClass` raises `TypeError` for a class receiver, where Ruby gives it a metaclass
(`vendor/ruby/v3.3.11/class.c`, `rb_singleton_class`). Most of the story has landed: a plain-object
module has a real singleton class, `rbClassAttachedObject` is ported
(`packages/ruby-compat/lib/object.ts:499`), `ClassAttribute.redefine` ports the
`attached_object.is_a?(Module)` arm (`packages/activesupport/lib/class-attribute.ts:36-42`), and
"works well with module singleton classes" is ported
(`packages/activesupport/test/core-ext/class/attribute.test.ts:152`).

What is left is a JS-class receiver. `it.skip("when defined in a class's singleton class")`
(`attribute.test.ts:131-132`) has an empty body and a `PERMANENT-SKIP`, and
`docs/porting/class-model.md` ("`singleton_class` is a per-object subclass") records the limit: a JS
class has no metaclass apart from its own statics. The operator has not ruled whether that
paragraph is final. If it is, close this story as `PERMANENT:`.

## Acceptance criteria

- `rbObjSingletonClass` answers a class receiver with an object for which `rbModSingletonP` is true and
  `rbClassAttachedObject` returns the class, with the class's statics readable through it.
- "when defined in a class's singleton class"
  (`activesupport/test/core_ext/class/attribute_test.rb`) is ported and runs.
- The class-receiver paragraph in `docs/porting/class-model.md` is removed.
