---
title: "Invokers: call a method, function, class or array as a guard or callback"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core
packages: ["aasm"]
deps: ["aasm-package-setup"]
deps-rfc: []
est-loc: 800
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-invokers"
blocked-by: null
closed-reason: null
---

## Context

Every guard and callback goes through `Invoker`. RFC § 3 has the rule for promises: an invoker
answers a promise only when what it called did, and arrays are awaited in order.

- A function gets the record as its first argument, then the event's arguments (RFC § 2). Its
  arity is read without that first parameter.
- `rbIseqParameters` and `rbProcArity` (`packages/ruby-compat/lib/method.ts`) read parameters
  and keywords from a function, so the arity rules port line by line.
- A failed function guard is recorded by `source_location`, which JS does not have. The
  port takes upstream's other branch, which records the function itself.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/lib/aasm/core/`:

- `invoker.rb` (63 lines)

`vendor/aasm/v6.0.0/lib/aasm/core/invokers/`:

- `base_invoker.rb` (41 lines)
- `class_invoker.rb` (57 lines)
- `literal_invoker.rb` (71 lines)
- `proc_invoker.rb` (74 lines)

`vendor/aasm/v6.0.0/spec/unit/`:

- `invoker_spec.rb` (143 lines, 14 tests)

`vendor/aasm/v6.0.0/spec/unit/invokers/`:

- `base_invoker_spec.rb` (57 lines, 7 tests)
- `class_invoker_spec.rb` (106 lines, 12 tests)
- `literal_invoker_spec.rb` (83 lines, 10 tests)
- `proc_invoker_spec.rb` (108 lines, 12 tests)

## Acceptance criteria

- [ ] A guard array stops at the first failure and never starts the next guard early. A test with async guards shows the order.
- [ ] A guard that answers a promise of `false` fails, and is recorded in `failures`.
- [ ] With only synchronous callbacks, `invoke` answers a plain value, not a promise.
- [ ] The `source_location` assertions are `PERMANENT-SKIP`, with a new line in `docs/porting/runtime-facts.md`.
- [ ] Every other test above is ported under its upstream name and passes.
