---
title: "class-superclass-read-answers-extend-link"
status: draft
updated: 2026-12-07
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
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

Ruby's `Class#superclass` (`vendor/ruby/v3.3.11/object.c:2191-2210` `rb_class_superclass`) skips the iclasses that `include` / `extend` splice into the ancestry and answers the next real class. So `Class.new(ActiveRecord::Base) { extend SomeModule }.superclass` is `ActiveRecord::Base`.

ruby-compat's `Module#extendObject` (`packages/ruby-compat/lib/include.ts`) splices a link into a class receiver's static prototype chain, so after a `Module` is extended onto a model class `Object.getPrototypeOf(klass)` is that link, not the superclass. The link inherits every static from the real superclass, so it passes for a class and the wrong answer is silent.

trails#8323 added the port, `rbClassSuperclass` (`packages/ruby-compat/lib/object.ts`, with its test in `object.trails.test.ts`), and converted the seven reads in `inheritance.ts` and `attribute-methods.ts` that Rails spells `superclass`: `define_attribute_methods` (`attribute_methods.rb:111`), `generate_alias_attributes` (`:128`), `instance_method_already_implemented?` (`:170`), `method_defined_within?` (`:187`), `set_base_class`, `descends_from_active_record?` (`inheritance.rb:85`) and `registerSubclass`.

This story is the rest: every class read of `Object.getPrototypeOf(<class>)` where Rails reads `superclass`.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `store.ts`, `model-schema.ts`, `translation.ts`, `enum.ts` and `validations/uniqueness.ts` call `rbClassSuperclass`; `persistence.ts`, `scoping/default.ts`, `no-touching.ts`, `associations.ts`, `has-and-belongs-to-many.ts` and `reflection.ts` have no such read left.
- Reads left in `packages/activerecord/lib/` whose Rails body says `superclass`: `scoping.ts:94` (`scoping.rb:124`), `connection-handling.ts:318` (`connection_handling.rb:321`), `relation/delegation.ts:96` (`relation/delegation.rb:57`), `core.ts:554` `parentClass` (`core.rb:350`) and `core.ts:739` (`core.rb:419`), `migration.ts:349` (`migration.rb:619`) and `migration.ts:1274` (`migration.rb:688`).
- Reads left with no `superclass` line found: `base.ts:373`, `attributes.ts:61`, `inheritance.ts:109`.

## Acceptance criteria

- [ ] Each of the seven reads in the first group uses `rbClassSuperclass`; the three in the second are checked against their Rails body and converted only where it says `superclass`.
- [ ] A test extends a module onto a model class and exercises at least one converted read from each file touched.
