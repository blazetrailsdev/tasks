---
title: "rbCallSuper finds a parent accessor defined after the child's"
status: draft
updated: 2026-12-29
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby searches the ancestry when `super` runs (`rb_call_super`, `vendor/ruby/v3.3.11/vm_eval.c:366`),
so a parent method defined after the child's is reached. `rbCallSuper`
(`packages/ruby-compat/lib/include.ts:1511`) falls back to `_superDefinedLater`
(`packages/ruby-compat/lib/include.ts:1564`) for that case, but the fallback reads only each
descriptor's `value`. An accessor whose parent accessor is defined later therefore raises.

Run on trails#12037: `class B extends A`, `rbModDefineMethod(B, "x", { get })` where `get` calls
`rbCallSuper`, then the same name defined on `A`.

- as a method: answers `later method`
- as an accessor: `NoMethodError: super: no superclass method 'get' for an instance of B`
- Ruby 3.3, `def x; super; end` then `A#x`: answers `"later"`

`@blazetrails/aasm`'s `noDirectAssignment` (`setupNoDirectAssignment`, `packages/aasm/lib/base.ts`,
from `vendor/aasm/v6.0.0/lib/aasm/base.rb:287-296`) defines such an accessor. A parent class that
gains its accessor after the `aasm` block is the case that breaks.

`include-class-module-seats-accessor-super-halves` is the seating side, at `include()`. This story
is the lookup when nothing was seated.

## Acceptance criteria

- `_superDefinedLater` finds `method` as a `value`, `get` or `set` half, and answers the same half
  of the next ancestor that has one, passing over an absent half (`isAbsentHalf`).
- A ruby-compat test defines a child getter and setter first and the parent's later, and `super`
  from both halves reaches the parent's.
- The method case still passes, and `rbCallSuper`'s seated path is unchanged.
