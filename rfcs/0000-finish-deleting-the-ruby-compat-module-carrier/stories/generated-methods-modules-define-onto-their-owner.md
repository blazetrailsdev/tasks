---
title: "A generated-methods module with one owning class needs no carrier"
status: draft
updated: 2026-12-01
rfc: "0000-finish-deleting-the-ruby-compat-module-carrier"
cluster: needs-ruling
packages: [activerecord, activemodel, activesupport]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Seven sites create a module, include it into one class in the same expression, and define methods on it later:

- `ActiveRecord::AttributeMethods::GeneratedAttributeMethods` (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/attribute_methods.rb:25,43-47`; `packages/activerecord/lib/attribute-methods.ts:176,260-267`), filled when the schema loads.
- `ActiveRecord::Enum::EnumMethods` (`enum.rb:295,327-333`; `packages/activerecord/lib/enum.ts:129`), which holds its `klass` and is filled by each `enum` call.
- ActiveModel's `generated_attribute_methods` (`active_model/attribute_methods.rb:401`, `Module.new.tap { |mod| include mod }`; `packages/activemodel/lib/attribute-methods.ts:362`).
- `_storeAccessorsModule` (`packages/activerecord/lib/store.ts:48`).
- `GeneratedAssociationMethods` (`packages/activerecord/lib/core.ts:720`).
- `CurrentAttributes`' generated methods (`packages/activesupport/lib/current-attributes.ts:266`).
- The encrypted-attribute module (`packages/activerecord/lib/encryption/encryptable-record.ts:80`), which also calls `superMethod`.

A member added to a plain-object module after `include()` does not reach the includer, and including again does not copy it (checked against `dist` on trails `b93373ccb0`). CLAUDE.md § "A Ruby module is a JS object or a JS class" allows only reordering, and no order puts a schema's readers before the class exists.

Each of these modules has one owner, the class that created it, not a list of includers.

## Acceptance criteria

- [ ] Blocked until this RFC's open question 1 is ruled on.
- [ ] As ruled. If the ruling is "define onto the owner": a definition on the module is installed on the owning class's prototype unless the class body already answers the name, the guard CLAUDE.md § "Generated attribute readers are properties" requires, with `super` seated by `rbSeatSuper`; `GeneratedAttributeMethods` and `EnumMethods` stop extending `Module`; the five `new Module()` sites are gone.
- [ ] A class-body override of a generated reader still wins and its `super` reaches the generated one.
- [ ] `isOwnedByGeneratedAttributeMethods` (`attribute-methods.ts:399`) answers as before.

## Notes

Over one PR's ceiling; split per site once the shape is ruled.
