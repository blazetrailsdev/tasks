---
title: "Port ViewComponent::Slotable and Slot (renders_one, renders_many, polymorphic slots)"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-features
packages: ["view-component", "trails-tsc"]
deps: [view-component-compiler]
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

`vendor/view_component/v4.25.0/lib/view_component/slotable.rb`: `renders_one` (`:75-142`),
`renders_many` (`:144-185`), `slot_type`, `inherited` (`:187-214`),
default slots (`:216-223`), polymorphic slots (`:231-281`),
`__vc_define_slot` and its validators (`:283-353`), and the instance side
`__vc_get_slot` / `__vc_set_slot` / `__vc_set_polymorphic_slot`
(`:355-482`). `slot.rb:1-134`: `Slot#to_s` (`:57-112`) and its
`method_missing` / `respond_to_missing?` (`:114-126`).

Per RFC Design §4: generated methods are `rbModDefineMethod` on the class;
the reader is a getter, setters are `withX` / `withXContent`; the build
step's merged interface types them. `Slot#method_missing` gets a
docs/method-missing-definers.md row.

The `slotable_test.rb` port is its own story
(`view-component-slotable-test`).

## Acceptance criteria

- `renders_one`, `renders_many` (lambda, component class and string-class
  forms) and polymorphic slots work from a `.tse` template block.
- Every slot-name validation raises the Rails error class with its message.
