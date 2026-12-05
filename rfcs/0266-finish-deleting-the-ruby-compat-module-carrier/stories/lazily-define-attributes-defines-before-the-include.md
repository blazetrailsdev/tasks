---
title: "LazilyDefineAttributes defines its accessors before it is included"
status: blocked
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: needs-ruling
packages: [activemodel]
deps:
  [
    module-subclasses-with-no-late-definitions-drop-the-carrier,
    claude-md-records-live-include-rulings,
    ruby-compat-define-method-writes-through-to-includers,
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11136
claim: "2026-12-05T04:02:44Z"
assignee: "abstract-controller-rendering-drops-the-carrier"
blocked-by: "needs live-include-module-sites-after-module-super-conversion: written through to the model prototype, the eager accessor shadows ActiveRecord's GeneratedAttributeMethods carrier (trailties loading.test.ts 'validates_acceptance_of' column title read null), until AR's generated module also writes through"
closed-reason: null
---

## Context

`ActiveModel::Validations::AcceptanceValidator::LazilyDefineAttributes` (`vendor/rails/v8.0.5.2/activemodel/lib/active_model/validations/acceptance.rb:27-77`) is a `Module` subclass. In Rails its `included` hook defines `respond_to_missing?` and `method_missing`, and the first miss calls `define_on(klass)`, which adds `attr_reader` / `attr_writer` to the module and removes the two hooks.

The port (`packages/activemodel/lib/validations/acceptance.ts:38`) `extends Module` and already defines eagerly: its `[included]` hook calls `defineOn(klass)`. With a carrier-free module that is too late, because `include()` copies members before it runs the hook, and a member added afterwards does not reach the includer.

`setupBang` (`acceptance.ts:30`) has `klass` in hand before it calls `include`.

## Prior art

`converge-lazily-define-attributes-to-rails-module-shape` (trails#7187) gave the port its Rails-shaped class. The eager `defineOn` it left in the `included` hook is why this is not a live include today.

## Acceptance criteria

- [ ] `LazilyDefineAttributes` does not extend `Module`. Its instance is a module by the shape `module-subclasses-with-no-late-definitions-drop-the-carrier` uses.
- [ ] Accessors that can be defined before `include(klass, mod)` runs are on the module before it runs (reordering, which CLAUDE.md § "A Ruby module is a JS object or a JS class" allows).
- [ ] The column-backed arm, where `define_on` must ask `klass.attribute_method?(name)` after the schema loads (`acceptance.rb:57-63`; trails#11015, `loading.test.ts` 'constants in app are autoloaded'), writes through under RFC 0266's question 1 ruling as amended 2026-12-04: the module instance carries RFC 0275's `reopenable` mark (the plain-object arm: a non-enumerable `[reopenable]` own member set in the constructor, not `static` on the class) and the accessor is defined with `rbModDefineMethod`, which skips a name the class already answers and seats `super`. The copied accessor never shadows the generated reader.
- [ ] `matches`, `defineOn` and `equals` stay methods of the class, so they are the module's singleton methods and are not copied onto the model.
- [ ] `includedModules(klass)` still finds an equal module through `equals`, so a second `validates_acceptance_of` with the same attributes does not include twice.
- [ ] The eager definition keeps its existing receipt, or the story records why Rails' lazy arm cannot be ported.
- [ ] The acceptance validation tests pass unchanged.
