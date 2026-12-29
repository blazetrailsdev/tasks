---
title: "The aasm block, the generated methods and firing an event"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core
packages: ["aasm"]
deps: ["aasm-machine"]
deps-rfc: []
est-loc: 830
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:41Z"
assignee: "aasm-dsl-and-instance"
blocked-by: null
closed-reason: null
---

## Context

`include(this, AASM)`, `this.aasm(...)`, `job.aasm()`, and the lifecycle in `aasm_fire_event`.
After this a plain class works.

- Generated names are in RFC § 2. They are written onto the class itself, as
  `define_method` does. RFC § 4 explains why one replaces a method of the same name.
- `states()` and `events()` answer an array. With `permitted` they run guards, so that
  overload answers a promise.
- The initial state's callbacks run from a plain read of `currentState`, so one that answers a
  promise raises (RFC § 3).
- `load_persistence` picks a module by the names of the class's ancestors. Only the plain and
  Active Record arms are ported.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/lib/aasm/`:

- `aasm.rb` (154 lines)
- `base.rb` (203 lines)
- `instance_base.rb` (119 lines)
- `persistence.rb` (45 lines)

`vendor/aasm/v6.0.0/lib/aasm/persistence/`:

- `plain_persistence.rb` (18 lines)

`vendor/aasm/v6.0.0/spec/unit/`:

- `simple_example_spec.rb` (48 lines, 5 tests)
- `new_dsl_spec.rb` (8 lines, 1 test)
- `states_on_one_line_example_spec.rb` (14 lines, 2 tests)
- `readme_spec.rb` (29 lines, 1 test)
- `override_warning_spec.rb` (80 lines, 3 tests)
- `reloading_spec.rb` (12 lines, 2 tests)

`vendor/aasm/v6.0.0/spec/models/`:

- `simple_example.rb` (18 lines)
- `simple_multiple_example.rb` (37 lines)
- `process_with_new_dsl.rb` (24 lines)
- `states_on_one_line_example.rb` (7 lines)
- `double_definer.rb` (16 lines)

## Acceptance criteria

- [ ] The lifecycle runs in upstream's order, awaited, with `error` and `ensure` callbacks as in Ruby. An error in an async callback reaches `error`.
- [ ] An async `beforeEnter` or `afterEnter` is awaited when an event fires, and raises `ArgumentError` naming the state when it runs for the initial state. `enter` does not run for the initial state, as in Ruby.
- [ ] `job.runBang()` on a class with no database behaves as in the gem.
- [ ] A generated method that replaces another logs upstream's warning.
- [ ] Every test above is ported under its upstream name and passes.
