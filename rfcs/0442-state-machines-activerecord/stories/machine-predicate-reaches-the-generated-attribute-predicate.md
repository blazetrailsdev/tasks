---
title: "A machine's predicate does not reach ActiveRecord's generated predicate"
status: ready
updated: 2026-12-27
rfc: "0442-state-machines-activerecord"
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

Ruby's machine defines `state?` over ActiveRecord's own `state?` and calls `super` when it is given
no argument (`vendor/state-machines/v0.306.0/lib/state_machines/machine/helper_generators.rb`,
`define_state_predicate`). ActiveRecord answers that `super` through `method_missing`, which is why
`owner_class_ancestor_has_method?` special-cases the name
(`vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record.rb:1257-1262`).

In trails the two spell `state?` differently. ActiveRecord generates `hasState`
(`docs/porting/naming-shape.md:19`, RFC 0208) and the machine defines `isState`
(`packages/state-machines/lib/machine/helper-generators.ts:57`), so `super` finds nothing, and the
machine does not override `hasState` as Ruby's overrides `state?`.
`packages/state-machines-activerecord/lib/integrations/active-record.ts` fills the gap with
`includeAttributeQuery`, a helper Ruby does not have, called from `set ownerClass`, whose Ruby
counterpart (`active_record.rb:475`) has no such step.

Measured on trails#11918: with the helper removed, one of the package's 508 tests fails,
`should test for existence on predicate without parameters` in
`machine-with-column-state-attribute.test.ts`.

Ruled by the operator on 2026-12-27: the spelling is `hasState`.

## Acceptance criteria

- On an ActiveRecord owner a machine's predicate is `hasState`, the name ActiveRecord generates.
- `super` in the machine's predicate reaches the predicate ActiveRecord generates.
- `includeAttributeQuery` is deleted, and the package's `extra-surface-internal` mark is 0.
- The test above passes under its unchanged name.
