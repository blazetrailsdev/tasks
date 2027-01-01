---
title: "param-delimiter-is-a-static-field-not-the-class-attribute"
status: draft
updated: 2027-01-01
rfc: "0296-activerecord"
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

Rails declares `param_delimiter` with `class_attribute` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/conversion.rb:32`)
and ActiveRecord assigns it through that writer: `self.param_delimiter = "_"`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/base.rb:333`). trails declares it with `classAttribute` in
`packages/activemodel/lib/conversion.ts:68`, but `packages/activerecord/lib/base.ts:336` has `static paramDelimiter = "_"`,
a class field that defines a plain data property and hides the class attribute's accessor. A subclass that overrides the
reader with `static get paramDelimiter()` therefore cannot pass a write on: `super.paramDelimiter = value` throws a
TypeError, where Ruby's inherited `param_delimiter=` works. Found in trails#12139.

## Acceptance criteria

- [ ] `Base` assigns `paramDelimiter` through the class attribute's writer, and declares the static without a field.
- [ ] `Object.getOwnPropertyDescriptor(Base, "paramDelimiter")` is not a data property.
- [ ] A subclass that overrides the reader can still be assigned through `super.paramDelimiter = value`.
