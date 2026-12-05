---
title: "extend-seats-displaced-static-for-rbcallsuper"
status: draft
updated: 2026-12-05
rfc: "0248-trailties-parity-100"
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

`Rails::Generators.print_list` (`vendor/rails/v8.0.5.2/railties/lib/rails/generators.rb:285-288`) filters hidden namespaces and calls `super`, reaching `Rails::Command::Behavior::ClassMethods#print_list` (`railties/lib/rails/command/behavior.rb`).

trails' `Generators.printList` (`packages/trailties/lib/generators.ts`, the `printList` static) spells that `super` as `ClassMethods.printList.call(this, base, namespaces)`, because `extend()` (`packages/ruby-compat/lib/include.ts`, the `if (!existing || getterIsMixin)` arm) seats the module's method only when the target has no own member, so `rbCallSuper` has nothing to reach from a class's own static.

`include()` already seats a displaced method for the instance side (`include.ts`, `seatDisplaced`). Raised in review of trails#11159.

## Acceptance criteria

- `extend()` seats a module method that a class's own static displaces, as `include()`'s `seatDisplaced` does for the prototype, so `rbCallSuper(this, Generators.printList, base, namespaces)` reaches `ClassMethods.printList`.
- `Generators.printList` calls `rbCallSuper` and no longer names `ClassMethods`.
- A ruby-compat test covers `rbCallSuper` from a class's own static into an `extend`ed module method.
