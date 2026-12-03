---
title: "LazilyDefineAttributes defines its accessors before it is included"
status: blocked
updated: 2026-12-02
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: needs-ruling
packages: [activemodel]
deps:
  [
    module-subclasses-with-no-late-definitions-drop-the-carrier,
    claude-md-records-live-include-rulings,
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11015
claim: "2026-12-02T15:57:09Z"
assignee: "lazily-define-attributes-defines-before-the-include"
blocked-by: "RFC 0266 open question 1 (operator ruling on one-owner write-through): the accessors cannot all be defined before include(). For an ActiveRecord model whose accepted attribute is a column, define_on must ask klass.attribute_method?(name) after the schema loads (acceptance.rb:57-63); defined eagerly, the copied accessor shadows the generated reader (trails#11015, loading.test.ts 'constants in app are autoloaded')."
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
- [ ] The column-backed arm, where `define_on` must ask `klass.attribute_method?(name)` after the schema loads (`acceptance.rb:57-63`; trails#11015, `loading.test.ts` 'constants in app are autoloaded'), writes through to `klass`'s prototype under RFC 0266's question 1 ruling: it skips a name the class already answers, and seats `super` with `rbSeatSuper`. The copied accessor never shadows the generated reader.
- [ ] `matches`, `defineOn` and `equals` stay methods of the class, so they are the module's singleton methods and are not copied onto the model.
- [ ] `includedModules(klass)` still finds an equal module through `equals`, so a second `validates_acceptance_of` with the same attributes does not include twice.
- [ ] The eager definition keeps its existing receipt, or the story records why Rails' lazy arm cannot be ported.
- [ ] The acceptance validation tests pass unchanged.
