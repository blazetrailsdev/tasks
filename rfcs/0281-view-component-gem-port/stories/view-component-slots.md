---
title: "Port ViewComponent::Slotable and Slot (renders_one, renders_many, polymorphic slots)"
status: draft
updated: 2026-12-08
rfc: "0281-view-component-gem-port"
cluster: vc-features
packages: ["view-component"]
deps: ["view-component-compiler"]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/view_component/v4.25.0/lib/view_component/slotable.rb`:

- `renders_one` (`:75-142`) and `renders_many` (`:144-185`);
- `slot_type` and `inherited` (`:187-214`);
- default slots (`:216-223`) and polymorphic slots (`:231-281`);
- `__vc_define_slot` and its validators (`:283-353`);
- the instance side, `__vc_get_slot`, `__vc_set_slot` and
  `__vc_set_polymorphic_slot` (`:355-482`).

`slot.rb:1-134` has `Slot#to_s` (`:57-112`) and its `method_missing` /
`respond_to_missing?` (`:114-126`). Generated methods are `rbModDefineMethod`
on the class (RFC Design §4). Lib only: the build-time interface is
`view-component-slot-types`, and the tests are the `view-component-slotable-test-*`
stories.

## Acceptance criteria

- `renders_one`, `renders_many` (in lambda, component-class and string-class
  forms) and polymorphic slots work from a `.tse` template block.
- Every slot-name validation raises the Rails error class with its message.
- `Slot#method_missing` gets its docs/method-missing-definers.md row.
